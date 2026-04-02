const express = require("express");
const router = express.Router();

const User = require("../models/User");
const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");

// Create user
router.post("/create", auth, authorizeRoles("admin"), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const user = new User({ name, email, password, role });
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//get all users
router.get("/", auth, authorizeRoles("admin"), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

//update user status
router.patch("/status/:id", auth, authorizeRoles("admin"), async (req, res) => {
  try {
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;