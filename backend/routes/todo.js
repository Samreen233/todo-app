const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getTodos, createTodo, updateTodo, deleteTodo, reorderTodos } = require("../controllers/todo");

router.get("/", auth, getTodos);
router.post("/", auth, createTodo);
router.put("/reorder", auth, reorderTodos); // New bulk route
router.put("/:id", auth, updateTodo);
router.delete("/:id", auth, deleteTodo);

module.exports = router;
