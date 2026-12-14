
const express = require("express");

const router = express.Router();

const {
  register,
  login,
  logout,
  getMe
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected route
router.get("/me", protect, getMe);

// Logout
router.post("/logout", logout);

module.exports = router;
