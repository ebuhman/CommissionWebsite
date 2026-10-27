const express = require("express");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const router = express.Router();
const handleCommission = require("../controllers/commissionController");

router.post("/commissions", upload.array("image", 5), handleCommission);  // Expect files with field name image

module.exports = router;
