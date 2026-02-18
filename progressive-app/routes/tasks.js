const express = require("express");
const router = express.Router();
const taskModel = require("../models/taskModel");

router.get("/", async (req, res) => {
  const tasks = await taskModel.getAllTasks();
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const { title } = req.body;
  const task = await taskModel.createTask(title);
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const updated = await taskModel.toggleTask(id);
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await taskModel.deleteTask(id);
  res.json({ message: "Deleted" });
});

module.exports = router;
