const { Client: NotionClient } = require("@notionhq/client");
const crypto = require("crypto");

const INTEGRATION_TIMEOUT_MS = 10_000;
const REQUIRED_NOTION_PROPERTIES = {
    taskName: "Task name",
    status: "Status",
    commissioner: "Commissioner",
    description: "Description"
};

let notionSchemaPromise;

const getRequestId = () => crypto.randomUUID();

const getNotionClient = () => {
    if (!process.env.NOTION_API_KEY || !process.env.NOTION_DATABASE_ID) {
        const error = new Error("Notion configuration is missing");
        error.category = "configuration";
        throw error;
    }

    return new NotionClient({
        auth: process.env.NOTION_API_KEY,
        timeoutMs: INTEGRATION_TIMEOUT_MS,
        retry: false
    });
};

const withTimeout = (promise, label) => {
    let timer;
    const timeout = new Promise((resolve, reject) => {
        timer = setTimeout(() => {
            const error = new Error(`${label} timed out`);
            error.category = "timeout";
            reject(error);
        }, INTEGRATION_TIMEOUT_MS);
    });

    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

const getNotionProperty = (properties, name, compatibleTypes = []) => {
    const exactProperty = properties[name];
    if (exactProperty && (!compatibleTypes.length || compatibleTypes.includes(exactProperty.type))) {
        return { name, ...exactProperty };
    }

    const compatibleProperty = Object.entries(properties).find(([propertyName, property]) => (
        propertyName.trim() === name && compatibleTypes.includes(property.type)
    ));

    if (compatibleProperty) {
        return { name: compatibleProperty[0], ...compatibleProperty[1] };
    }

    if (!exactProperty) {
        const error = new Error(`Required Notion property is missing: ${name}`);
        error.category = "notion-schema";
        throw error;
    }

    throw Object.assign(new Error(`Notion property has an incompatible type: ${name}`), { category: "notion-schema" });
};

const getSelectOptions = (property) => {
    if (property.type === "status") {
        return property.status?.options || [];
    }

    if (property.type === "select") {
        return property.select?.options || [];
    }

    return [];
};

const validateNotionSchema = (properties) => {
    const taskName = getNotionProperty(properties, REQUIRED_NOTION_PROPERTIES.taskName, ["title"]);
    const status = getNotionProperty(properties, REQUIRED_NOTION_PROPERTIES.status, ["status", "select"]);
    const commissioner = getNotionProperty(properties, REQUIRED_NOTION_PROPERTIES.commissioner, ["rich_text"]);
    const description = getNotionProperty(properties, REQUIRED_NOTION_PROPERTIES.description, ["rich_text"]);

    const statusOption = getSelectOptions(status).find(option => option.name === "Not started");
    if (!statusOption) {
        throw Object.assign(new Error("Not started is not an available Notion status option"), { category: "notion-schema" });
    }

    return { taskName, status, statusOption, commissioner, description };
};

const getNotionSchema = async () => {
    if (!notionSchemaPromise) {
        notionSchemaPromise = (async () => {
            const notion = getNotionClient();
            const database = await withTimeout(
                notion.databases.retrieve({ database_id: process.env.NOTION_DATABASE_ID }),
                "Notion schema retrieval"
            );
            const dataSource = database.data_sources?.[0];
            let properties = database.properties || {};
            let parent = { database_id: process.env.NOTION_DATABASE_ID };

            if (dataSource?.id) {
                const source = await withTimeout(
                    notion.dataSources.retrieve({ data_source_id: dataSource.id }),
                    "Notion data-source schema retrieval"
                );
                properties = source.properties || {};
                parent = { data_source_id: dataSource.id };
            }

            return { ...validateNotionSchema(properties), parent };
        })().catch(error => {
            notionSchemaPromise = undefined;
            throw error;
        });
    }

    return notionSchemaPromise;
};

const textProperty = (type, value) => ({
    [type]: [{ text: { content: value } }]
});

const getFileExtension = (mimetype) => ({
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp"
}[mimetype]);

const buildNotionProperties = (schema, contact, details) => {
    const properties = {
        [schema.taskName.id || schema.taskName.name]: textProperty("title", "New Commission"),
        [schema.status.id || schema.status.name]: schema.status.type === "status"
            ? { status: { id: schema.statusOption.id } }
            : { select: { id: schema.statusOption.id } }
    };

    if (contact) {
        properties[schema.commissioner.id || schema.commissioner.name] = textProperty(schema.commissioner.type, contact);
    }

    if (details) {
        properties[schema.description.id || schema.description.name] = textProperty(schema.description.type, details);
    }

    return properties;
};

const sendToDiscord = async ({ contact, details, files }) => {
    if (!process.env.DISCORD_WEBHOOK) {
        const error = new Error("Discord configuration is missing");
        error.category = "configuration";
        throw error;
    }

    const form = new FormData();
    form.append("payload_json", JSON.stringify({
        content: "New commission submission",
        allowed_mentions: { parse: [] },
        embeds: [{
            title: "New Commission",
            fields: [
                { name: "Commissioner", value: contact, inline: false },
                { name: "Description", value: details || "—", inline: false }
            ]
        }]
    }));

    files.forEach((file, index) => {
        form.append(
            `files[${index}]`,
            new Blob([file.buffer], { type: file.mimetype }),
            `commission-reference-${index + 1}.${getFileExtension(file.mimetype)}`
        );
    });

    const response = await withTimeout(fetch(`${process.env.DISCORD_WEBHOOK}?wait=true`, {
        method: "POST",
        body: form,
        signal: AbortSignal.timeout(INTEGRATION_TIMEOUT_MS)
    }), "Discord delivery");

    if (!response.ok) {
        const error = new Error("Discord delivery failed");
        error.category = "provider";
        error.provider = "discord";
        error.status = response.status;
        throw error;
    }
};

const createNotionPage = async ({ contact, details }) => {
    const notion = getNotionClient();
    const schema = await getNotionSchema();
    return withTimeout(notion.pages.create({
        parent: schema.parent,
        properties: buildNotionProperties(schema, contact, details)
    }), "Notion page creation");
};

const processCommission = async ({ contact, details, files }) => {
    const requestId = getRequestId();
    const outcomes = { discord: "not-attempted", notion: "not-attempted" };

    try {
        await getNotionSchema();
    } catch (error) {
        outcomes.notion = "failed";
        console.error("Commission provider failure", {
            requestId,
            provider: "notion",
            category: error.category || "unexpected",
            errorName: error.name || "Error",
            errorCode: error.code || undefined,
            causeCode: error.cause?.code || undefined,
            status: error.status || undefined,
            outcomes
        });
        return { success: false, message: "Commission could not be processed" };
    }

    try {
        await sendToDiscord({ contact, details, files });
        outcomes.discord = "succeeded";
    } catch (error) {
        outcomes.discord = "failed";
        console.error("Commission provider failure", {
            requestId,
            provider: "discord",
            category: error.category || "unexpected",
            errorName: error.name || "Error",
            errorCode: error.code || undefined,
            causeCode: error.cause?.code || undefined,
            status: error.status || undefined,
            outcomes
        });
        return { success: false, message: "Commission could not be processed" };
    }

    try {
        await createNotionPage({ contact, details });
        outcomes.notion = "succeeded";
    } catch (error) {
        outcomes.notion = "failed";
        console.error("Commission provider failure", {
            requestId,
            provider: "notion",
            category: error.category || "unexpected",
            errorName: error.name || "Error",
            errorCode: error.code || undefined,
            causeCode: error.cause?.code || undefined,
            status: error.status || undefined,
            outcomes
        });
        return { success: false, message: "Commission could not be processed" };
    }

    return { success: true, message: "Commission processed" };
};

module.exports = processCommission;
