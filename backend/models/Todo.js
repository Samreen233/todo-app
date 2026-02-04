const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Indexing for faster lookups and sorting
TodoSchema.index({ user: 1, order: 1 });

module.exports = mongoose.model("Todo", TodoSchema);