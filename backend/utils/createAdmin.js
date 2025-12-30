const User = require("../models/User");
const bcrypt = require("bcryptjs");

module.exports = async () => {
  const admin = await User.findOne({ role: "admin" });
  if (!admin) {
    const hashed = await bcrypt.hash("admin@123", 10);
    await User.create({
      name: "Admin",
      email: "admin@admin.com",
      password: hashed,
      role: "admin"
    });
    console.log("Admin created");
  }
};
