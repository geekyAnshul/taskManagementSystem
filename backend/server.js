



const app = require("./app");
const connectDB = require("./config/db");
const createDefaultAdmin = require("./utils/createAdmin");

connectDB();
createDefaultAdmin();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
