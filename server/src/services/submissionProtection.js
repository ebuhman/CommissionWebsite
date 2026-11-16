const crypto = require("crypto");

const MAX_IP_ATTEMPTS = 3;
const IP_WINDOW_MS = 24 * 60 * 60 * 1000;
const CONTACT_LOCK_MS = 10 * 60 * 1000;
const SUCCESS_LOCK_MS = 30 * 24 * 60 * 60 * 1000;
const IDEMPOTENCY_RETENTION_MS = SUCCESS_LOCK_MS;
const IDEMPOTENCY_KEY_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;
const FINGERPRINT_SECRET = process.env.IDEMPOTENCY_FINGERPRINT_SECRET || crypto.randomBytes(32);

const ipAttempts = new Map();
const contactAttempts = new Map();
const successfulContacts = new Map();
const idempotencyRecords = new Map();

function now() {
    return Date.now();
}

function normalizeContact(contact) {
    return String(contact)
        .normalize("NFKC")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
}

function hash(value) {
    return crypto.createHmac("sha256", FINGERPRINT_SECRET).update(value).digest("hex");
}

function contactKey(contact) {
    return hash(normalizeContact(contact));
}

function getClientIp(req) {
    return req.ip || "unknown";
}

function makeFingerprint({ name, contact, details, files }) {
    const imageHashes = (files || []).map((file) => hash(file.buffer));
    return hash(JSON.stringify({
        name: String(name),
        contact: normalizeContact(contact),
        details: details == null ? "" : String(details),
        images: imageHashes.map((imageHash, index) => ({
            hash: imageHash,
            mimetype: files[index].mimetype,
            size: files[index].size
        }))
    }));
}

function pruneExpired(currentTime = now()) {
    for (const [ip, timestamps] of ipAttempts) {
        const recent = timestamps.filter((timestamp) => timestamp > currentTime - IP_WINDOW_MS);
        if (recent.length === 0) {
            ipAttempts.delete(ip);
        } else {
            ipAttempts.set(ip, recent);
        }
    }

    for (const [key, timestamp] of contactAttempts) {
        if (timestamp <= currentTime - CONTACT_LOCK_MS) {
            contactAttempts.delete(key);
        }
    }

    for (const [key, timestamp] of successfulContacts) {
        if (timestamp <= currentTime - SUCCESS_LOCK_MS) {
            successfulContacts.delete(key);
        }
    }

    for (const [key, record] of idempotencyRecords) {
        if (record.expiresAt <= currentTime) {
            idempotencyRecords.delete(key);
        }
    }
}

function response(status, message) {
    return { status, result: { success: false, message } };
}

function beginSubmission({ key, fingerprint, contact, ip }, currentTime = now()) {
    pruneExpired(currentTime);

    const existing = idempotencyRecords.get(key);
    if (existing) {
        if (existing.fingerprint !== fingerprint) {
            return response(409, "This submission key cannot be reused for different information");
        }

        if (existing.state === "processing") {
            return response(409, "This submission is already being processed. Please wait a moment.");
        }

        return {
            status: existing.status,
            result: existing.result,
            replay: true
        };
    }

    const normalizedContact = contactKey(contact);
    const lastContactAttempt = contactAttempts.get(normalizedContact);
    if (lastContactAttempt && lastContactAttempt > currentTime - CONTACT_LOCK_MS) {
        return response(429, "You have recently submitted a commission. Please wait before submitting another request.");
    }

    const lastSuccessfulContact = successfulContacts.get(normalizedContact);
    if (lastSuccessfulContact && lastSuccessfulContact > currentTime - SUCCESS_LOCK_MS) {
        return response(429, "You have recently submitted a commission. Please wait before submitting another request.");
    }

    const attempts = ipAttempts.get(ip) || [];
    if (attempts.length >= MAX_IP_ATTEMPTS) {
        const retryAfter = Math.max(1, Math.ceil((attempts[0] + IP_WINDOW_MS - currentTime) / 1000));
        return {
            ...response(429, "Too many submission attempts. Please try again later."),
            retryAfter
        };
    }

    ipAttempts.set(ip, [...attempts, currentTime]);
    contactAttempts.set(normalizedContact, currentTime);
    idempotencyRecords.set(key, {
        fingerprint,
        state: "processing",
        contact: normalizedContact,
        createdAt: currentTime,
        expiresAt: currentTime + IDEMPOTENCY_RETENTION_MS
    });

    return { status: 201, reserved: true, contact: normalizedContact };
}

function finishSubmission(key, { status, result }, currentTime = now()) {
    const record = idempotencyRecords.get(key);
    if (!record) {
        return;
    }

    record.state = status === 201 ? "succeeded" : "failed";
    record.status = status;
    record.result = result;
    record.expiresAt = currentTime + IDEMPOTENCY_RETENTION_MS;

    if (status === 201) {
        successfulContacts.set(record.contact, currentTime);
    }
}

function validateIdempotencyKey(value) {
    return typeof value === "string" && IDEMPOTENCY_KEY_PATTERN.test(value);
}

function requireIdempotencyKey(req, res, next) {
    if (!validateIdempotencyKey(req.get("Idempotency-Key"))) {
        return res.status(400).json({
            success: false,
            message: "A valid Idempotency-Key header is required"
        });
    }

    next();
}

function getClientIpForTesting(req) {
    return getClientIp(req);
}

module.exports = {
    beginSubmission,
    finishSubmission,
    getClientIp: getClientIpForTesting,
    makeFingerprint,
    normalizeContact,
    requireIdempotencyKey,
    validateIdempotencyKey
};
