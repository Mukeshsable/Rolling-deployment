
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// MySQL Connection Pool
const db = mysql.createPool({
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "studentdb",

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    // MySQL 8 caching_sha2_password authentication fix
    allowPublicKeyRetrieval: true
});

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

// Database Readiness Check
app.get("/ready", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.status(200).json({
            status: "ready",
            database: "connected"
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);

        res.status(503).json({
            status: "not ready",
            database: "disconnected"
        });
    }
});

// Version Endpoint
app.get("/version", (req, res) => {
    res.json({
        version: "2.0"
    });
});

// Home
app.get("/", (req, res) => {
    res.status(200).send("Student Management Backend is Running!");
});

// Get Students
app.get("/students", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT id, name, email, course FROM students ORDER BY id"
        );

        res.json(rows);
    } catch (error) {
        console.error("Get students error:", error.message);

        res.status(500).json({
            error: "Failed to fetch students"
        });
    }
});

// Add Student
app.post("/students", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                error: "Name and email are required"
            });
        }

        const [result] = await db.query(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            [name, email, course || "Not specified"]
        );

        const [rows] = await db.query(
            "SELECT id, name, email, course FROM students WHERE id = ?",
            [result.insertId]
        );

        res.status(201).json(rows[0]);

    } catch (error) {
        console.error("Add student error:", error.message);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                error: "Email already exists"
            });
        }

        res.status(500).json({
            error: "Failed to add student"
        });
    }
});

// Delete Student
app.delete("/students/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid student ID"
            });
        }

        const [result] = await db.query(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error("Delete student error:", error.message);

        res.status(500).json({
            error: "Failed to delete student"
        });
    }
});

// Start Server
if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
