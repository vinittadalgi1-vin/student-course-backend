const db = require("../config/db");

// Add a new course
exports.addCourse = (req, res) => {
  const { course_name, course_code, course_duration } = req.body;

  if (!course_name || !course_code || !course_duration) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = "INSERT INTO courses (course_name, course_code, course_duration) VALUES (?, ?, ?)";
  db.query(query, [course_name, course_code, course_duration], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Course code already exists" });
      }
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.status(201).json({ message: "Course added successfully", courseId: result.insertId });
  });
};

// Get all courses
exports.getAllCourses = (req, res) => {
  const query = "SELECT * FROM courses";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json(results);
  });
};
