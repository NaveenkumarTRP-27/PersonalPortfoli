const express = require("express");
const cors = require("cors");
const db = require("./db");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Personal Portfolio Backend is Running!");
});

// Database connection test
app.get("/api/test-db", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS result");

        res.json({
            message: "Database connected successfully!",
            database: "personal_portfolio"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Get projects
app.get("/api/projects", async (req, res) => {
    try {
        const [projects] = await db.query(
            "SELECT * FROM projects ORDER BY id DESC"
        );

        res.json(projects);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Unable to retrieve projects"
        });
    }
});

// Save contact message
app.post("/api/contact", async (req, res) => {
    try {
        const {
            name,
            email,
            message
        } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !message.trim() ||
            name.length > 100 ||
            email.length > 254 ||
            message.length > 2000
        ) {
            return res.status(400).json({
                message: "Please provide valid contact details."
            });
        }

        await db.execute(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
            [name.trim(), email.trim(), message.trim()]
        );

        res.status(201).json({
            message: "Your message was sent successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Unable to save your message"
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});