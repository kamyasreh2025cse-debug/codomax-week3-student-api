const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

// Check that the API is running and MySQL is reachable.
app.get("/", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ message: "Student Management REST API is running", database: "connected" });
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(500).json({ message: "API is running, but database connection failed" });
  }
});

// CREATE: add a student
app.post("/api/students", async (req, res) => {
  try {
    const { name, roll_no, department, email } = req.body;

    if (!name || !roll_no || !department || !email) {
      return res.status(400).json({
        message: "name, roll_no, department and email are required"
      });
    }

    const sql = "INSERT INTO students (name, roll_no, department, email) VALUES (?, ?, ?, ?)";
    const [result] = await db.execute(sql, [
      name.trim(),
      roll_no.trim(),
      department.trim(),
      email.trim()
    ]);

    res.status(201).json({
      message: "Student registered successfully",
      studentId: result.insertId
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Roll number or email already exists" });
    }
    console.error(error);
    res.status(500).json({ message: "Failed to register student" });
  }
});

// READ: get all students
app.get("/api/students", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students ORDER BY id");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to retrieve students" });
  }
});

// READ: get one student by ID
app.get("/api/students/:id", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to retrieve student" });
  }
});

// UPDATE: update a student by ID
app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, roll_no, department, email } = req.body;

    if (!name || !roll_no || !department || !email) {
      return res.status(400).json({
        message: "name, roll_no, department and email are required"
      });
    }

    const sql = `
      UPDATE students
      SET name = ?, roll_no = ?, department = ?, email = ?
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [
      name.trim(),
      roll_no.trim(),
      department.trim(),
      email.trim(),
      req.params.id
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student updated successfully" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Roll number or email already exists" });
    }
    console.error(error);
    res.status(500).json({ message: "Failed to update student" });
  }
});

// DELETE: delete a student by ID
app.delete("/api/students/:id", async (req, res) => {
  try {
    const [result] = await db.execute("DELETE FROM students WHERE id = ?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete student" });
  }
});

async function startServer() {
  try {
    await db.query("SELECT 1");
    console.log("Connected to MySQL database.");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not connect to MySQL:", error.message);
    console.error("Check your .env settings and make sure MySQL Server is running.");
    process.exit(1);
  }
}

startServer();
