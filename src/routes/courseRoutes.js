const express = require("express");
const router = express.Router();
const db = require("../config/db");cd "D:\New folder\student-course-backend"


// ADD COURSE (ADMIN)
router.post("/add", (req, res) => {
  const { course_name, description } = req.body;

  if (!course_name || !description) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql =
    "INSERT INTO courses (course_name, description) VALUES (?, ?)";

  db.query(sql, [course_name, description], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(201).json({
      message: "Course added successfully",
      courseId: result.insertId,
    });
  });
});

// GET ALL COURSES
router.get("/all", (req, res) => {
  const sql = "SELECT * FROM courses";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
});

module.exports = router;
