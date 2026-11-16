const express = require("express");
const multer = require("multer");
const path = require("path");
require("dotenv").config();

const commissionRoutes = require("./routes/commissionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Render's single public proxy hop is trusted so req.ip identifies the client.
app.set("trust proxy", 1);

// Parse JSON requests
app.use(express.json());

// Path to client files
const clientPath = path.join(__dirname, "../../client");
const publicPath = path.join(clientPath, "public");
const indexPath = path.join(publicPath, "index.html");

const staticPages = {
    "/": "index.html",
    "/about": "about.html",
    "/commissions": "commissions.html",
    "/tos": "tos.html"
};

// Serve frontend files
app.use(express.static(clientPath));

// API routes
app.use("/api", commissionRoutes);

// Serve the prebuilt document for each browser route.
app.use((req, res, next) => {
    if (req.method === "GET" && req.accepts("html") && staticPages[req.path]) {
        return res.sendFile(path.join(publicPath, staticPages[req.path]));
    }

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
