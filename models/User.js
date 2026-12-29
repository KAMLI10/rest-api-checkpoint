const mongoose = require("mongoose");

// The schema describes what a user looks like in the database
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, min: 0 },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("User", userSchema);
