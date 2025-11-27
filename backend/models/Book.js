const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  type: { type: String, default: "book" },
  title: String,
  author: String,
  category: String,
  totalCopies: Number,
});

module.exports = mongoose.model("Book", bookSchema);
