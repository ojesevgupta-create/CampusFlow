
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
