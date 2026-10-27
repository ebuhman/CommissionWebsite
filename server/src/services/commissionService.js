const processCommission = async ({ name, contact, details, files }) => {
    const WEBHOOK_URL = DISCORD_WEBHOOK;
    const BASE_URL = "http://localhost:3000"; // Change this to the domain later

    const fileUrls = files.map(file => {
        return `${BASE_URL}/uploads/${file.filename}`;
    });

    const message = `
    New commission submitted
    
    Name: ${name}
    Contact: ${contact}
    Details: ${details}
    `;

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: message
            })
        });
        
        if (!response.ok) {
            throw new Error("Webhook failed");
        }

        console.log("Processing commission:", {
            name,
            contact,
            details,
            fileUrls
        });
        return { 
            success: true,
            message: "Commission processed"
        };
    }   catch (error) {
        console.error("Service error:", error);
        return {
            success: false,
            message: "Internal error"
        };
    }
};

module.exports = processCommission;