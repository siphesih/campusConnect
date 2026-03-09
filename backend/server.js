const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // default XAMPP user
  password: "",       // default XAMPP password
  database: "campusconnect",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Connected to MySQL database!");
});

// ==================== AUTHENTICATION ====================

// -------- REGISTER API --------
app.post("/api/register", async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [username, email, hashedPassword, role], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Username or email already exists" });
      }
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ message: "User registered successfully" });
  });
});

// -------- LOGIN API --------
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) return res.status(400).json({ message: "All fields required" });

  const sql = "SELECT * FROM users WHERE username = ?";
  db.query(sql, [username], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length === 0) return res.status(400).json({ message: "User not found" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    res.json({ 
      message: "Login successful", 
      user: { 
        id: user.id, 
        username: user.username, 
        role: user.role 
      } 
    });
  });
});

// ==================== USERS API ====================

// GET ALL USERS
app.get("/api/users", (req, res) => {
  const sql = "SELECT id, username, email, role FROM users";
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json(results);
  });
});

// GET SINGLE USER
app.get("/api/users/:id", (req, res) => {
  const { id } = req.params;
 const sql = "SELECT id, username, email, role FROM users";

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(results[0]);
  });
});

// CREATE NEW USER
app.post("/api/users", async (req, res) => {
  const { username, email, password, role, contact, status } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Username, email and password are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (username, email, password, role, contact, status) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(
      sql,
      [username, email, hashedPassword, role || "student", contact || null, status || "active"],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Username or email already exists" });
          }
          console.error("Error creating user:", err);
          return res.status(500).json({ message: "Database error", error: err });
        }
        res.json({
          success: true,
          message: "User created successfully!",
          id: result.insertId,
        });
      }
    );
  } catch (error) {
    console.error("Error hashing password:", error);
    res.status(500).json({ message: "Error processing password" });
  }
});

// UPDATE USER
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role, contact, status } = req.body;

  try {
    let sql;
    let params;

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      sql =
        "UPDATE users SET username = ?, email = ?, password = ?, role = ?, contact = ?, status = ? WHERE id = ?";
      params = [username, email, hashedPassword, role, contact, status, id];
    } else {
      sql =
        "UPDATE users SET username = ?, email = ?, role = ?, contact = ?, status = ? WHERE id = ?";
      params = [username, email, role, contact, status, id];
    }

    db.query(sql, params, (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ message: "Username or email already exists" });
        }
        console.error("Error updating user:", err);
        return res.status(500).json({ message: "Database error", error: err });
      }
      res.json({ success: true, message: "User updated successfully!" });
    });
  } catch (error) {
    console.error("Error hashing password:", error);
    res.status(500).json({ message: "Error processing password" });
  }
});

// DELETE USER
app.delete("/api/users/:id", (req, res) => {
  const { id } = req.params;

  const checkSql = "SELECT COUNT(*) as count FROM support_requests WHERE user_id = ?";
  db.query(checkSql, [id], (err, results) => {
    if (err) {
      console.error("Error checking user relations:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (results[0].count > 0) {
      const updateSql = "UPDATE support_requests SET user_id = NULL WHERE user_id = ?";
      db.query(updateSql, [id], (updateErr) => {
        if (updateErr) {
          console.error("Error updating related requests:", updateErr);
          return res.status(500).json({ message: "Database error", error: updateErr });
        }

        const deleteSql = "DELETE FROM users WHERE id = ?";
        db.query(deleteSql, [id], (deleteErr) => {
          if (deleteErr) {
            console.error("Error deleting user:", deleteErr);
            return res.status(500).json({ message: "Database error", error: deleteErr });
          }
          res.json({ success: true, message: "User deleted successfully!" });
        });
      });
    } else {
      const deleteSql = "DELETE FROM users WHERE id = ?";
      db.query(deleteSql, [id], (deleteErr) => {
        if (deleteErr) {
          console.error("Error deleting user:", deleteErr);
          return res.status(500).json({ message: "Database error", error: deleteErr });
        }
        res.json({ success: true, message: "User deleted successfully!" });
      });
    }
  });
});

// UPDATE USER STATUS
app.patch("/api/users/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = "UPDATE users SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating user status:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "User status updated successfully!" });
  });
});

// ==================== SUPPORT REQUESTS API ====================

// GET ALL SUPPORT REQUESTS
app.get("/api/support-requests", (req, res) => {
  const sql = "SELECT * FROM support_requests ORDER BY created_at DESC";
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching support requests:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json(results);
  });
});

// CREATE SUPPORT REQUEST
app.post("/api/support-requests", (req, res) => {
  const { user_id, requestType, subject, preferredDate, preferredTime, description, urgency } = req.body;

  if (!requestType || !subject || !preferredDate || !preferredTime || !description) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO support_requests 
    (user_id, request_type, subject, preferred_date, preferred_time, description, urgency) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [user_id || null, requestType, subject, preferredDate, preferredTime, description, urgency],
    (err, result) => {
      if (err) {
        console.error("Error inserting support request:", err);
        return res.status(500).json({ message: "Database error", error: err });
      }
      res.json({ success: true, message: "Support request submitted successfully!" });
    }
  );
});

// UPDATE SUPPORT REQUEST STATUS
app.patch("/api/support-requests/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = "UPDATE support_requests SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating request status:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Request status updated successfully!" });
  });
});

// DELETE SUPPORT REQUEST
app.delete("/api/support-requests/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM support_requests WHERE id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting support request:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Support request deleted successfully!" });
  });
});

// ==================== ANNOUNCEMENTS API ====================

// GET ALL ANNOUNCEMENTS
app.get("/api/announcements", (req, res) => {
  const sql = "SELECT * FROM announcements ORDER BY published_date DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching announcements:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json(results);
  });
});

// CREATE NEW ANNOUNCEMENT
app.post("/api/announcements", (req, res) => {
  const { title, content, published_date, expiry_date, status } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const publishedDate = published_date || new Date().toISOString().split('T')[0];
  
  const sql = `
    INSERT INTO announcements (title, content, published_date, expiry_date, status)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [title, content, publishedDate, expiry_date || null, status || "Active"], (err, result) => {
    if (err) {
      console.error("Error inserting announcement:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Announcement created successfully!" });
  });
});

// UPDATE ANNOUNCEMENT
app.put("/api/announcements/:id", (req, res) => {
  const { id } = req.params;
  const { title, content, published_date, expiry_date, status } = req.body;

  const sql = `
    UPDATE announcements
    SET title = ?, content = ?, published_date = ?, expiry_date = ?, status = ?
    WHERE id = ?
  `;
  db.query(sql, [title, content, published_date, expiry_date, status, id], (err, result) => {
    if (err) {
      console.error("Error updating announcement:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Announcement updated successfully!" });
  });
});

// DELETE ANNOUNCEMENT
app.delete("/api/announcements/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM announcements WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting announcement:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Announcement deleted successfully!" });
  });
});

// ==================== FEEDBACK API ====================

// GET ALL FEEDBACK
app.get("/api/feedback", (req, res) => {
  const sql = `
    SELECT f.*, u.username as student_name 
    FROM feedback f 
    LEFT JOIN users u ON f.user_id = u.id 
    ORDER BY f.created_at DESC
  `;
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching feedback:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json(results);
  });
});

// GET SINGLE FEEDBACK
app.get("/api/feedback/:id", (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT f.*, u.username as student_name 
    FROM feedback f 
    LEFT JOIN users u ON f.user_id = u.id 
    WHERE f.id = ?
  `;
  
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error fetching feedback:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Feedback not found" });
    }
    res.json(results[0]);
  });
});

// CREATE NEW FEEDBACK
app.post("/api/feedback", (req, res) => {
  const { user_id, subject, comment, rating } = req.body;

  if (!subject || !comment || !rating) {
    return res.status(400).json({ message: "Subject, comment and rating are required" });
  }

  const sql = `
    INSERT INTO feedback (user_id, subject, comment, rating, status)
    VALUES (?, ?, ?, ?, 'pending')
  `;
  
  db.query(sql, [user_id || null, subject, comment, rating], (err, result) => {
    if (err) {
      console.error("Error creating feedback:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ 
      success: true, 
      message: "Feedback submitted successfully!",
      id: result.insertId 
    });
  });
});

// UPDATE FEEDBACK STATUS
app.patch("/api/feedback/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = "UPDATE feedback SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating feedback status:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Feedback status updated successfully!" });
  });
});

// DELETE FEEDBACK
app.delete("/api/feedback/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM feedback WHERE id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting feedback:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    res.json({ success: true, message: "Feedback deleted successfully!" });
  });
});

// ==================== SERVER ==================== 
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));