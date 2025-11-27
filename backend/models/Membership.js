const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({
  duration: Number,
  extend: Boolean,
  months: Number,
});

module.exports = mongoose.model("Membership", membershipSchema);
