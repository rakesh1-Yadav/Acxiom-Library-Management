const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");

router.post("/add", async (req, res) => {
  const membership = await Membership.create(req.body);
  res.json(membership);
});

router.get("/:id", async (req, res) => {
  const member = await Membership.findById(req.params.id);
  res.json(member);
});

router.put("/update", async (req, res) => {
  const updated = await Membership.findByIdAndUpdate(
    req.body.membershipNo,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;
