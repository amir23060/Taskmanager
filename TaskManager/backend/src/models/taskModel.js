const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    taskName: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    description: { type: String, trim: true },
    ongoing: { type: Boolean, default: false },
    completed: { type: Boolean, default: false },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);
