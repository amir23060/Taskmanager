const express = require("express");
const router = express.Router();
const {
  addTask,
  getTask,
  taskChange,
} = require("../controllers/taskControllers");
const authMiddleware = require("../middleware/autMiddleware");
router.get("/task", authMiddleware, getTask);
router.post("/task", authMiddleware, addTask);
router.put("/task/:id/status", taskChange);
module.exports = router;
