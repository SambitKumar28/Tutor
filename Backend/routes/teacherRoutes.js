const express = require("express");
const router = express.Router();
const {
  createTeacher,
  getTeachers,
  getTeacherById,
} = require("../controllers/teacherController");

const { protect } = require("../middleware/authMiddleware");

// Protected Route
router.post("/", protect, createTeacher);

// Public Routes
router.get("/", getTeachers);
router.get("/:id", getTeacherById);

module.exports = router;