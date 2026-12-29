const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// POST /api/courses
router.post("/", async (req, res) => {
  const newCourse = new Course(req.body);
  await newCourse.save();
  res.status(201).json(newCourse);
});

// GET /api/courses
router.get("/", async (req, res) => {
  const allCourses = await Course.find();
  res.json(allCourses);
});

// GET /api/courses/:id
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course === null) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json(course);
});

// PUT /api/courses/:id
router.put("/:id", async (req, res) => {
  if (!req.body) {
    return res.status(400).json({ message: "Request body is required" });
  }
  const result = await Course.updateOne(
    { _id: req.params.id },
    { $set: req.body },
    { runValidators: true }
  );
  if (result.matchedCount === 0) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json({ message: "Course updated successfully", result });
});

// DELETE /api/courses/:id
router.delete("/:id", async (req, res) => {
  const result = await Course.deleteOne({ _id: req.params.id });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json({ message: "Course deleted successfully", result });
});

// Missing fields, wrong types and invalid ids are the client's mistake
router.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: err.message });
  }
  next(err);
});

module.exports = router;
