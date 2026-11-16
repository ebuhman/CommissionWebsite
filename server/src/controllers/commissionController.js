const processCommission = require("../services/commissionService");

const commissionController = async (req, res) => {
    const files = req.files || [];

    try {
        const { name, contact, details } = req.body;

        if (!name || !contact) {
            return res.status(400).json({
                success: false,
                message: "Name and contact information are required"
            });
        }

        for (const file of files) {
            if (!["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)) {
                return res.status(400).json({
                    success: false,
                    message: "Only PNG, JPEG, and WebP images are allowed"
                });
            }
        }

        const result = await processCommission({
            name,
            contact,
            details,
            files
        });

        if (!result.success) {
            return res.status(502).json(result);
        }

        return res.status(result.success ? 201 : 502).json(result);
    } catch (error) {
        console.error("Commission controller failure", {
            requestId: error.requestId || "unassigned",
            category: error.category || "unexpected"
        });

        return res.status(500).json({
            success: false,
            message: "Commission could not be processed"
        });
    } finally {
        for (const file of files) {
            file.buffer = null;
        }
    }
};

module.exports = commissionController;
