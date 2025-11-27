const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const Returned = require("../models/Returned");

// Get issued books
router.get("/issued", async (req, res) => {
  res.json(await Issue.find());
});

// Issue book
router.post("/issue", async (req, res) => {
  const issue = await Issue.create(req.body);
  res.json(issue);
});

// Return + FinePay
router.post("/return", async (req, res) => {
  const data = req.body;

  await Returned.create(data);

  await Issue.deleteOne({ serialNo: data.serialNo });

  res.json({ message: "Return completed successfully" });
});

module.exports = router;
