const express = require("express");
const app = express();

// Middleware to parse incoming JSON data in req.body
app.use(express.json());

// Sample in-memory data
let students = [
  { id: 1, name: "Kapil", course: "CSE" },
  { id: 2, name: "Umakant", course: "Java" }
];

// 1. CREATE (POST) - Add a new student
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 2. READ (GET) - Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// 3. UPDATE (PUT) - Update a student by ID
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = req.body.name || student.name;
  student.course = req.body.course || student.course;
  res.json(student);
});

// 4. DELETE (DELETE) - Remove a student by ID
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter((s) => s.id !== id);
  res.json({ message: `Student with ID ${id} deleted` });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
