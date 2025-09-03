import React, { useEffect, useState } from "react";
import {
  getQuestions,
  addQuestion,
  deleteQuestion,
  updateQuestion,
} from "./Api";

function App() {
  const [questions, setQuestions] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null); // ✅ to check if editing

  // Load questions from backend
  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await getQuestions();
      setQuestions(res.data);
    } catch (err) {
      console.error("Error fetching questions:", err);
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !body) {
      alert("Title and body required!");
      return;
    }

    try {
      if (editingId) {
        // ✅ Update mode
        const res = await updateQuestion(editingId, { title, body });
        setQuestions(
          questions.map((q) => (q.id === editingId ? res.data : q))
        );
        setEditingId(null);
      } else {
        // ✅ Add mode
        const res = await addQuestion({ title, body });
        setQuestions([...questions, res.data]);
      }

      setTitle("");
      setBody("");
    } catch (err) {
      console.error("Error saving question:", err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteQuestion(id);
      setQuestions(questions.filter((q) => q.id !== id));
    } catch (err) {
      console.error("Error deleting question:", err);
    }
  };

  // Handle edit click
  const handleEdit = (q) => {
    setTitle(q.title);
    setBody(q.body);
    setEditingId(q.id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Questions from Backend</h1>

      {/* ✅ Form to add / update */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 15px" }}>
          {editingId ? "Update Question" : "Add Question"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setTitle("");
              setBody("");
            }}
            style={{ marginLeft: "10px", padding: "8px 15px" }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* ✅ Show questions */}
      {questions.length === 0 ? (
        <p>No questions yet...</p>
      ) : (
        <ul>
          {questions.map((q) => (
            <li key={q.id}>
              <strong>{q.title}</strong> - {q.body}
              <button
                onClick={() => handleEdit(q)}
                style={{ marginLeft: "10px", color: "blue" }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(q.id)}
                style={{ marginLeft: "10px", color: "red" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
