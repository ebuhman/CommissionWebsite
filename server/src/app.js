const express = require("express");
const multer = require("multer");
const path = require("path");
require("dotenv").config();

const commissionRoutes = require("./routes/commissionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON requests
app.use(express.json());

// Path to client files
const clientPath = path.join(__dirname, "../../client");
const indexPath = path.join(clientPath, "public/index.html");

// Serve frontend files
app.use(express.static(clientPath));

// API routes
app.use("/api", commissionRoutes);

// Serve the frontend for browser routes
app.use((req, res, next) => {
    if (req.method === "GET" && req.accepts("html")) {
        return res.sendFile(indexPath);
    }

    next();
});

// Error handler
app.use((error, req, res, next) => {
    console.error("Request failure", {
        category: error.code || "unexpected"
    });

    if (error.code === "INVALID_FILE_TYPE") {
        return res.status(400).json({
            success: false,
            message: "Only PNG, JPEG, and WebP images are allowed"
        });
    }

    if (error instanceof multer.MulterError) {
        const message = error.code === "LIMIT_FILE_SIZE"
            ? "File too large"
            : ["LIMIT_FILE_COUNT", "LIMIT_UNEXPECTED_FILE"].includes(error.code)
                ? "Only up to five PNG, JPEG, or WebP images are allowed"
                : "Invalid file upload";

        return res.status(400).json({ success: false, message });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
