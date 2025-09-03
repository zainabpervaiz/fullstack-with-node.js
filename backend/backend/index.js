const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory database
let questions = [];

// ---------------- Routes ---------------- //

// Test Route
app.get("/", (req, res) => {
  res.send("HI AM ZAINAB ✅");
});

// ✅ GET all questions
app.get("/api/questions", (req, res) => {
  res.json(questions);
});

// ✅ POST a new question
app.post("/api/questions", (req, res) => {
  const { title, body } = req.body;

  if (!title || !body) {
    return res.status(400).json({ error: "Title and body are required" });
  }

  const newQuestion = {
    id: questions.length + 1,
    title,
    body,
  };

  questions.push(newQuestion);
  res.status(201).json(newQuestion);
});

// ✅ PUT - update a question
app.put("/api/questions/:id", (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body;

  const question = questions.find((q) => q.id == id);
  if (!question) {
    return res.status(404).json({ error: "Question not found" });
  }

  question.title = title || question.title;
  question.body = body || question.body;

  res.json(question);
});

// ✅ DELETE - remove a question
app.delete("/api/questions/:id", (req, res) => {
  const { id } = req.params;
  const index = questions.findIndex((q) => q.id == id);

  if (index === -1) {
    return res.status(404).json({ error: "Question not found" });
  }

  questions.splice(index, 1);
  res.json({ message: "Question deleted successfully" });
});

// ---------------- Server ---------------- //
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
