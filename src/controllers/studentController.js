const db = require("../config/db");
const bcrypt = require("bcrypt");

// Register student
exports.registerStudent = async (req, res) => {
  const { name, email, password, role, course_id } = req.body;

  if (!name || !email || !password || !role || !course_id) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = "INSERT INTO students (name, email, password, role, course_id) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [name, email, hashedPassword, role, course_id], (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ message: "Email already exists" });
        }
        return res.status(500).json({ message: "Database error", error: err });
      }
      res.status(201).json({ message: "Student registered successfully", studentId: result.insertId });
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get students with course info
exports.getStudents = (req, res) => {
  const query = `
    SELECT s.student_id, s.name, s.email, s.role, c.course_name, c.course_code
    FROM students s
    LEFT JOIN courses c ON s.course_id = c.course_id
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(200).json(results);
  });
};

// Update student details
exports.updateStudent = (req, res) => {
  const { student_id } = req.params;
  const { name, email, password, role, course_id } = req.body;

  if (!student_id) {
    return res.status(400).json({ message: "Student ID is required" });
  }

  // Prepare fields to update
  const fields = [];
  const values = [];

  if (name) {
    fields.push("name = ?");
    values.push(name);
  }
  if (email) {
    fields.push("email = ?");
    values.push(email);
  }
  if (password) {
    const bcrypt = require("bcrypt");
    const hashedPassword = bcrypt.hashSync(password, 10);
    fields.push("password = ?");
    values.push(hashedPassword);
  }
  if (role) {
    fields.push("role = ?");
    values.push(role);
  }
  if (course_id) {
    fields.push("course_id = ?");
    values.push(course_id);
  }

  if (fields.length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  values.push(student_id);

  const query = `UPDATE students SET ${fields.join(", ")} WHERE student_id = ?`;

  db.query(query, values, (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Email already exists" });
      }
      return res.status(500).json({ message: "Database error", error: err });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student updated successfully" });
  });
};




// Delete student (restrict if associated with course)
exports.deleteStudent = (req, res) => {
  const { student_id } = req.params;

  const checkQuery = "SELECT course_id FROM students WHERE student_id = ?";
  db.query(checkQuery, [student_id], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    if (results.length === 0) return res.status(404).json({ message: "Student not found" });

    if (results[0].course_id) {
      return res.status(400).json({ message: "Cannot delete student assigned to a course" });
    }

    const deleteQuery = "DELETE FROM students WHERE student_id = ?";
    db.query(deleteQuery, [student_id], (err2, result2) => {
      if (err2) return res.status(500).json({ message: "DB error", error: err2 });
      res.status(200).json({ message: "Student deleted successfully" });
    });
  });
};



// Delete student with optional cascade
exports.deleteStudentCascade = (req, res) => {
  const { student_id } = req.params;

  const deleteQuery = "DELETE FROM students WHERE student_id = ?";
  db.query(deleteQuery, [student_id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted successfully (cascade applied)" });
  });
};


// Student can view ONLY their own profile
exports.getMyProfile = (req, res) => {
  const student_id = req.user.student_id;

  const query = `
    SELECT s.student_id, s.name, s.email, s.role,
           c.course_name, c.course_code
    FROM students s
    LEFT JOIN courses c ON s.course_id = c.course_id
    WHERE s.student_id = ?
  `;

  db.query(query, [student_id], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", err });
    res.status(200).json(results[0]);
  });
};
