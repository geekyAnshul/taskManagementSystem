const Task = require("../models/Task");
const User = require("../models/User");

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.json(task);
};

exports.getAllTasks = async (req, res) => {
  const tasks = await Task.find()
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email");

  res.json(tasks);
};

exports.getUsers = async (req, res) => {
  const users = await User.find({ role: "user" }).select("name email");
  res.json(users);
};


exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: "Task update failed" });
  }
};
