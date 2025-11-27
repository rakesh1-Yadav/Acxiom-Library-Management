const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  bookName: String,
  author: String,
  serialNo: String,
  issueDate: String,
  returnDate: String,
});

module.exports = mongoose.model("Issue", issueSchema);
