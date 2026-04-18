const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://neetupathak7568_db_user:neetu%40123@cluster0.5m7bufv.mongodb.net/studentDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  course: String
});

// Model
const Student = mongoose.model("Student", StudentSchema);

// API: Add student
app.post("/add", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Student added");
});

// API: Get students
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// Start server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});