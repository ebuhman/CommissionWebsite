const express = require("express");
const multer = require("multer");
const router = express.Router();
const handleCommission = require("../controllers/commissionController");

const ALLOWED_MIME_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp"
]);
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 5,
        fileSize: MAX_IMAGE_SIZE_BYTES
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

router.post("/commissions", upload.array("image", 5), handleCommission);

module.exports = router;
