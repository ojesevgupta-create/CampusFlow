
const express = require("express");
const router = express.Router();
const Timetable = require("../models/Timetable");

// Get all timetable entries
router.get("/", async (req, res) => {
  try {
    const entries = await Timetable.find().sort({ createdAt: 1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a timetable entry
router.post("/", async (req, res) => {
  try {
    const entry = new Timetable({
      subject: req.body.subject,
      day: req.body.day,
      time: req.body.time,
    });

    const savedEntry = await entry.save();
    res.status(201).json(savedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Edit an existing timetable entry
router.patch("/:id", async (req, res) => {
  try {
    const updates = {};

    if (typeof req.body.subject === "string") {
      updates.subject = req.body.subject.trim();
    }

    if (typeof req.body.day === "string") {
      updates.day = req.body.day.trim();
    }

    if (typeof req.body.time === "string") {
      updates.time = req.body.time.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide a valid update.",
      });
    }

    if (Object.values(updates).some(value => !value)) {
      return res.status(400).json({
        message: "Subject, day and time cannot be empty.",
      });
    }

    const updatedEntry = await Timetable.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedEntry) {
      return res.status(404).json({ message: "Entry not found." });
    }

    res.json(updatedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a timetable entry
router.delete("/:id", async (req, res) => {
  try {
    const deletedEntry = await Timetable.findByIdAndDelete(req.params.id);

    if (!deletedEntry) {
      return res.status(404).json({ message: "Entry not found" });
    }

    res.json({ message: "Timetable entry deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
