const processCommission = require("../services/commissionService");

const commissionController = async (req, res) => {
    try {
        const { name, contact, details } = req.body;
        const files = req.files || [];

        const MAX_SIZE = 50 * 1024 * 1024;

        if (!name || !contact) {
            return res.status(400).json({
                success: false,
                message: "Name and contact information are required"
            });
        }

        for (const file of files) {
            if (file.size > MAX_SIZE) {
                return res.status(400).json({
                    success: false,
                    message: "File too large"
                });
            }

            if (!file.mimetype.startsWith("image/")) {
                return res.status(400).json({
                    success: false,
                    message: "Only image files are allowed"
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
            return res.status(500).json(result);
        }

        return res.status(201).json(result);
    } catch (error) {
        console.error("Controller error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

module.exports = commissionController;