// src/api.js
import axios from "axios";

// Base URL of backend
const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Get all questions
export const getQuestions = () => API.get("/questions");

// Add new question
export const addQuestion = (newQuestion) => API.post("/questions", newQuestion);

// Delete question
export const deleteQuestion = (id) => API.delete(`/questions/${id}`);

// Update question
export const updateQuestion = (id, updatedQuestion) =>
  API.put(`/questions/${id}`, updatedQuestion);
