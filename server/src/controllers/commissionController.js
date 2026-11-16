const processCommission = require("../services/commissionService");
const {
    beginSubmission,
    finishSubmission,
    getClientIp,
    makeFingerprint
} = require("../services/submissionProtection");

const commissionController = async (req, res) => {
    const files = req.files || [];
    let reservedKey = null;

    try {
        const { name, contact, details } = req.body;

        if (!name || !contact) {
            return res.status(400).json({
                success: false,
                message: "Name and contact information are required"
            });
        }

        if (req.body.website) {
            return res.status(400).json({
                success: false,
                message: "Commission could not be processed"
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

        const idempotencyKey = req.get("Idempotency-Key");
        const reservation = beginSubmission({
            key: idempotencyKey,
            fingerprint: makeFingerprint({ name, contact, details, files }),
            contact,
            ip: getClientIp(req)
        });

        if (reservation.replay || !reservation.reserved) {
            if (reservation.retryAfter) {
                res.set("Retry-After", String(reservation.retryAfter));
            }
            return res.status(reservation.status).json(reservation.result);
        }

        reservedKey = idempotencyKey;

        const result = await processCommission({
            name,
            contact,
            details,
            files
        });

        if (!result.success) {
            finishSubmission(idempotencyKey, { status: 502, result });
            return res.status(502).json(result);
        }

        finishSubmission(idempotencyKey, { status: 201, result });
        return res.status(result.success ? 201 : 502).json(result);
    } catch (error) {
        if (reservedKey) {
            finishSubmission(reservedKey, {
                status: 500,
                result: {
                    success: false,
                    message: "Commission could not be processed"
                }
            });
        }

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
