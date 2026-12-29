const path = require("path");
// Load the environment variables from config/.env
require("dotenv").config({ path: path.join(__dirname, "config", ".env"), quiet: true });
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 5000;

// Read JSON bodies and put them in req.body
app.use(express.json());

// Express 5 sends errors from async routes to the error handler below,
// so the routes do not need try/catch.

// GET: return all users
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST: add a new user to the database
app.post("/users", async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

// PUT: edit a user by id
app.put("/users/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // return the updated user
    runValidators: true, // check the schema rules on updates too
  });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// DELETE: remove a user by id
app.delete("/users/:id", async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted", user });
});

// Error handler: must be after the routes and have four parameters
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "This email is already used" });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

// Connect to the database first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
