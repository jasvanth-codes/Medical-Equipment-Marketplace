const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getAllUsers,
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ADMIN DASHBOARD (Protected + Admin Only)
router.get("/dashboard", protect, admin, getDashboard);

// MANAGE USERS (Protected + Admin Only)
router.get("/users", protect, admin, getAllUsers);

module.exports = router;
