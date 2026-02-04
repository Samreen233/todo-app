const Todo = require("../models/Todo");

exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user }).sort({ order: 1 }).lean();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title, priority } = req.body;
    const lastTodo = await Todo.findOne({ user: req.user }).sort({ order: -1 });
    const order = lastTodo ? lastTodo.order + 1 : 0;

    const todo = new Todo({ user: req.user, title, priority, order });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      { $set: req.body },
      { new: true }
    );
    if (!updatedTodo) return res.status(404).json({ message: "Todo not found" });
    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.reorderTodos = async (req, res) => {
  try {
    const { updatedTodos } = req.body; // [{_id, order}, ...]
    const bulkOps = updatedTodos.map(item => ({
      updateOne: {
        filter: { _id: item._id, user: req.user },
        update: { order: item.order }
      }
    }));
    await Todo.bulkWrite(bulkOps);
    res.json({ message: "Order synced" });
  } catch (err) {
    res.status(500).json({ message: "Reorder failed" });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const deleted = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user });
    if (!deleted) return res.status(404).json({ message: "Todo not found" });
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};