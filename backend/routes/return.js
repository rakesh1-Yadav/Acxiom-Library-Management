const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const Returned = require("../models/Returned");

// GET all issued books (for ReturnBook page)
router.get("/", async (req, res) => {
  try {
    const issued = await Issue.find();
    res.json(issued);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// CONFIRM RETURN + FINE PAYMENT
router.post("/confirm", async (req, res) => {
  try {
    const {
      bookName,
      author,
      serialNo,
      issueDate,
      returnDate,
      fine,
      finePaid,
      remarks,
    } = req.body;

    if (!bookName || !author || !serialNo || !issueDate || !returnDate) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Save return record
    await Returned.create({
      bookName,
      author,
      serialNo,
      issueDate,
      returnDate,
      fine,
      finePaid,
      remarks,
    });

    // Remove from issued list
    await Issue.deleteOne({ serialNo });

    res.json({ message: "Return completed successfully!" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
