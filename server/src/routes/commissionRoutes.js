const express = require("express");
const multer = require("multer");
const router = express.Router();
const handleCommission = require("../controllers/commissionController");
const { requireIdempotencyKey } = require("../services/submissionProtection");

const ALLOWED_MIME_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp"
]);

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 5,
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
            const error = new Error("Unsupported image MIME type");
            error.code = "INVALID_FILE_TYPE";
            return callback(error);
        }

        callback(null, true);
    }
});

router.post("/commissions", requireIdempotencyKey, upload.array("image", 5), handleCommission);

module.exports = router;
