const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getMyProfile,
} = require("../controllers/userController");

// Logged-in user profile
router.get("/profile", protect, getMyProfile);

// Admin only
router.get("/", protect, authorize("admin"), getAllUsers);

// Any logged-in user
router.get("/:id", protect, getUserById);

// Admin or Staff
router.put("/:id", protect, authorize("admin", "staff"), updateUser);

// Admin only
router.delete("/:id", protect, authorize("admin"), deleteUser);

module.exports = router;