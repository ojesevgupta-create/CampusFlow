
const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// GET all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD a new note
router.post("/", async (req, res) => {
  try {
    const note = new Note({
      title: req.body.title,
      content: req.body.content,
    });

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// EDIT an existing note
router.patch("/:id", async (req, res) => {
  try {
    const updates = {};

    if (typeof req.body.title === "string") {
      updates.title = req.body.title.trim();
    }

    if (typeof req.body.content === "string") {
      updates.content = req.body.content.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide a valid update.",
      });
    }

    if (
      (updates.title !== undefined && !updates.title) ||
      (updates.content !== undefined && !updates.content)
    ) {
      return res.status(400).json({
        message: "Title and content cannot be empty.",
      });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found." });
    }

    res.json(updatedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a note
router.delete("/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found." });
    }

    res.json({ message: "Note deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
