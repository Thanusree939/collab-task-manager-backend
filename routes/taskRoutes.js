const express = require("express");
const router = express.Router();

const {
  createTask,
  getMyTasks,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const { verifyToken } = require("../middleware/auth");

router.post("/create", verifyToken, createTask);
router.get("/my-tasks", verifyToken, getMyTasks);
router.put("/update-status", verifyToken, updateTaskStatus);
router.delete("/delete/:taskId", verifyToken, deleteTask);

module.exports = router;
