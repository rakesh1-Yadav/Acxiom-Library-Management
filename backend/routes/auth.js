const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

/* ==========================
      SIGNUP ROUTE
========================== */
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // check if email exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const user = await User.create({
      name,
      email,
      password, // (simple version, no hashing)
      role: role || "user",
    });

    res.json({ message: "Signup successful", user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error during signup" });
  }
});

/* ==========================
      LOGIN ROUTE
========================== */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "secretkey123"
  );

  res.json({ token, user });
});

router.get("/create-admin", async (req, res) => {
  const user = await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: "123456",
    role: "admin"
  });

  res.json({ message: "Admin Created", user });
});


module.exports = router;
