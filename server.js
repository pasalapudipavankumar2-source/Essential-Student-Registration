require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Student = require("./models/Student");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Could not load students." });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const { rollNumber, name, course, email } = req.body;
    if (![rollNumber, name, course, email].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "Please complete all fields." });
    }
    const student = await Student.create({
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      course: course.trim(),
      email: email.trim().toLowerCase()
    });
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "That roll number is already registered." });
    res.status(500).json({ message: "Could not register student." });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Student not found." });
    res.json({ message: "Student deleted." });
  } catch (error) {
    res.status(400).json({ message: "Invalid student ID." });
  }
});

async function start() {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is missing. Create a .env file using .env.example.");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

start();