const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// SIGNUP
// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { fullName, age, email, password, role } = req.body; // 👈 role added

    if (!role || !["doctor", "patient"].includes(role)) {
      return res.status(400).json({ message: "Role must be doctor or patient" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      age,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Find user only by email first
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Account does not exist" });
    }

    // Check if role matches
    if (user.role !== role) {
  return res
    .status(400)
    .json({ message: `This account is registered as ${user.role}, not ${role}` });
}


    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful!",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        age: user.age,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



module.exports = router;
