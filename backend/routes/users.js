const express = require("express");
const router = express.Router();
const User = require("../models/User");

// New user
router.post("/", async (req, res) => {
  res.json(await User.create(req.body));
});

// Load existing
router.get("/:id", async (req, res) => {
  res.json(await User.findById(req.params.id));
});

// Update user
router.put("/:id", async (req, res) => {
  res.json(
    await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
});

module.exports = router;
