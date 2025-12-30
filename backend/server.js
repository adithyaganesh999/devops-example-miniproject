const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// IMPORTANT: service name MUST be "mongo"
mongoose.connect("mongodb://mongo:27017/devopsdb")
  .then(() => console.log("Mongo connected"))
  .catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
  name: String
});

const User = mongoose.model("User", UserSchema);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/add", async (req, res) => {
  const user = new User({ name: req.body.name });
  await user.save();
  res.send("User saved");
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
