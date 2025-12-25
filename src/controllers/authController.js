// const db = require("../config/db");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ message: "Email and password required" });
//   }

//   const query = "SELECT * FROM students WHERE email = ?";
//   db.query(query, [email], async (err, results) => {
//     if (err) return res.status(500).json({ message: "DB error", err });

//     if (results.length === 0) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const user = results[0];
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     // Create token
//     const token = jwt.sign(
//       {
//         student_id: user.student_id,
//         role: user.role
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: "1h" }
//     );

//     res.status(200).json({
//       message: "Login successful",
//       token,
//       role: user.role
//     });
//   });
// };



const bcrypt = require("bcrypt");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query(
    "SELECT * FROM students WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    console.log("❌ Email not found");
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const user = rows[0];

  console.log("👉 Plain password:", password);
  console.log("👉 Hashed password:", user.password);

  const isMatch = await bcrypt.compare(password, user.password);
  console.log("👉 Password match:", isMatch);

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // continue JWT logic...
};
