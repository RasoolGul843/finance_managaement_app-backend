const express = require("express");
const router = express.Router();

const { registertionController, loginController } = require("../controllers/authController");

// Register Route
router.post("/register", registertionController);

// Login Route
router.post("/login", loginController);

module.exports = router;