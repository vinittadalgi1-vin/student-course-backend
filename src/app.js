// const express = require("express");
// const app = express();
// require("./config/db"); // DB connection

// app.use(express.json());

// // Import routes
// const courseRoutes = require("./routes/courseRoutes");
// const studentRoutes = require("./routes/studentRoutes");

// // Use routes
// app.use("/api/courses", courseRoutes);  // ✅ Make sure path matches
// app.use("/api/students", studentRoutes);

// app.get("/", (req, res) => {
//   res.send("Student Course Backend Running");
// });

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// const authRoutes = require("./routes/authRoutes");

// app.use("/api/auth", authRoutes);



// const express = require("express");
// require("dotenv").config();
// require("./config/db");

// const app = express();
// app.use(express.json());

// app.use("/api/auth", require("./routes/authRoutes"));

// app.get("/", (req, res) => {
//   res.send("Student Course Backend Running");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });



const express = require("express");
require("dotenv").config();
require("./config/db");

const app = express();
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes")); // ✅ VERY IMPORTANT
app.use("/api/students", require("./routes/studentRoutes"));

app.get("/", (req, res) => {
  res.send("Student Course Backend Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
   

