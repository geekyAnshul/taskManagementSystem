const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const admin = require("../middlewares/adminMiddleware");
const controller = require("../controllers/adminController");

router.post("/tasks", auth, admin, controller.createTask);
router.get("/tasks", auth, admin, controller.getAllTasks);
router.get("/users", auth, admin, controller.getUsers);
router.put("/tasks/:id", auth, admin, controller.updateTask);

module.exports = router;
