const express = require("express");
const path = require("path");
require("dotenv").config();

const commissionRoutes = require("./routes/commissionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON requests
app.use(express.json());

// Paths to client files and uploaded images
const clientPath = path.join(__dirname, "../../client");
const indexPath = path.join(clientPath, "public/index.html");
const uploadsPath = path.join(__dirname, "../uploads");

// Serve frontend files
app.use(express.static(clientPath));

// Serve uploaded images
app.use("/uploads", express.static(uploadsPath));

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
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});