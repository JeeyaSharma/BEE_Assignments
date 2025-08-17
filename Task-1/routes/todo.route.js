const express = require("express");
const { createTodo, getAllTodos, deleteTodo, editTodo, updateTodo, searchTodo, filterTodo, clearActiveTodos } = require("../controllers/todo.controllers");
const router = express.Router();

// Create Todos
router.post("/create",createTodo);

// Get all Todos
router.get("/getAll",getAllTodos);

// Delete Todo
router.delete("/delete/:id",deleteTodo);

// Edit Todo
router.put("/edit/:id",editTodo);

// Update status(toggle) of todo
router.put("/update/:id",updateTodo);

// Search Todo
router.get("/search",searchTodo);

// Filter Todo
router.get("/filter",filterTodo);

// Clear Completed Todos
router.delete("/clear",clearActiveTodos);

module.exports = router;