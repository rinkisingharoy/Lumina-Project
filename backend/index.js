
const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

// ================= MIDDLEWARE =================
app.use(cors());               // allow frontend requests
app.use(express.json());       // read JSON body

// ================= ROOT TEST =================
app.get("/", (req, res) => {
  res.send("Backend is running 🎉");
});

// ================= REGISTER =================
// REGISTER API (after database)
app.post("/api/register", (req, res) => {
  const { name, phone, roll, email, college, semester, password } = req.body;

  const sql = `
    INSERT INTO users (name, phone, roll, email, college, semester, password)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, phone, roll, email, college, semester, password],
    (err, result) => {
      if (err) {
        console.error("❌ Error inserting user:", err);
        return res.json({
          success: false,
          message: "❌ Registration failed"
        });
      }

      console.log("✅ User saved in database");

      res.json({
        success: true,
        message: "🎉 Registered successfully!"
      });
    }
  );
});



// ================= LOGIN =================
// ================= LOGIN WITH MYSQL =================
app.post("/api/login", (req, res) => {
  const { roll, password } = req.body;

  const sql = "SELECT * FROM users WHERE roll = ? AND password = ?";

  db.query(sql, [roll, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.json({
        success: false,
        message: "Server error"
      });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        message: "✅ Login successful!"
      });
    } else {
      res.json({
        success: false,
        message: "❌ Invalid roll number or password"
      });
    }
  });
});

// ================= CONTACT ADMIN =================
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    res.json({
      success: true,
      message: "Message sent successfully!",
    });
  });
});


// ================= START SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
