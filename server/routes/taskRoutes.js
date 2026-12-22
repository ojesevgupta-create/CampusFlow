
const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD a new task
router.post("/", async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      completed: false,
    });

    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE an existing task
router.patch("/:id", async (req, res) => {
  try {
    const updates = {};

    if (typeof req.body.title === "string") {
      updates.title = req.body.title.trim();
    }

    if (typeof req.body.completed === "boolean") {
      updates.completed = req.body.completed;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide a valid update.",
      });
    }

    if (updates.title !== undefined && !updates.title) {
      return res.status(400).json({
        message: "Task title cannot be empty.",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
  returnDocument: 'after',
  runValidators: true
}
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
