const mongoose = require("mongoose");

const returnedSchema = new mongoose.Schema({
  bookName: String,
  author: String,
  serialNo: String,
  issueDate: String,
  returnDate: String,
  fine: Number,
  finePaid: Boolean,
  remarks: String,
});

module.exports = mongoose.model("Returned", returnedSchema);
