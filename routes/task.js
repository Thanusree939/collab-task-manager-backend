const express = require("express");
const router = express.Router();
const {
  createTask,
  getMyTasks,
  updateTaskStatus,
  deleteTask
} = require("../controllers/taskController");

// Task routes
router.post("/create", createTask);
router.get("/my-tasks", getMyTasks);
router.put("/update-status", updateTaskStatus);
router.delete("/delete/:taskId", deleteTask);

module.exports = router;
