const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");
const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin, isStudent } = require("../middleware/roleMiddleware");

// Public routes
router.post("/register", studentController.registerStudent);

// Admin routes
router.get("/all", verifyToken, isAdmin, studentController.getStudents);
router.put("/update/:student_id", verifyToken, isAdmin, studentController.updateStudent);
router.delete("/delete/:student_id", verifyToken, isAdmin, studentController.deleteStudent);
router.delete(
  "/delete-cascade/:student_id",
  verifyToken,
  isAdmin,
  studentController.deleteStudentCascade
);

// Student route
router.get("/me", verifyToken, isStudent, studentController.getMyProfile);

module.exports = router;
