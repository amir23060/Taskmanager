const Task = require("../models/taskModel");
const addTask = async (req, res) => {
  try {
    const userId = req.userId;
    const { taskName, category, description, ongoing, completed } = req.body;
    const taskAdded = new Task({
      taskName,
      category,
      description,
      ongoing: ongoing || false,
      completed: completed || false,
      userId: userId,
    });
    await taskAdded.save();
    res.status(201).json(taskAdded);
  } catch (error) {
    res.status(500).json({ message: "something went wrong", error });
  }
};
const getTask = async (req, res) => {
  try {
    const userId = req.userId;
    const tasks = await Task.find({ userId });
    if (tasks.length === 0) {
      return res.status(404).json({ message: "No tasks found" });
    }
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "something went wrong", error });
  }
};
const taskChange = async (req, res) => {
  try {
    const { ongoing, completed, taskName, category, description } = req.body;
    const { id } = req.params;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { ongoing, completed, taskName, category, description },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(202).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error });
  }
};

module.exports = { addTask, getTask, taskChange };
