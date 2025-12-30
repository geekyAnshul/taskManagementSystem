const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const controller = require("../controllers/taskController");

router.post("/tasks", auth, controller.createTask);
router.get("/tasks", auth, controller.getTasks);
router.get("/tasks/:id", auth, controller.getTaskById);
router.delete("/tasks/:id", auth, controller.deleteTask);
router.put("/tasks/status/:id", auth, controller.updateTaskStatus);

module.exports = router;
