const express = require("express");
const router = express.Router();

const Record = require("../models/Record");
const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");


// ➕ Create record (Admin only)
router.post("/", auth, authorizeRoles("admin"), async (req, res) => {
  try {
    const { amount, type, category } = req.body;

    if (!amount || !type || !category) {
    return res.status(400).json({ message: "All fields are required" });
    }

    if (!["income", "expense"].includes(type)) {
    return res.status(400).json({ message: "Invalid type" });
    }
    const record = new Record(req.body);
    await record.save();

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 📋 Get records (All roles)
router.get("/", auth, authorizeRoles("admin", "analyst", "viewer"), async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;

    const records = await Record.find(filter);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✏️ Update record (Admin only)
router.put("/:id", auth, authorizeRoles("admin"), async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
    );

    if (!record) {
    return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ❌ Delete record (Admin only)
router.delete("/:id", auth, authorizeRoles("admin"), async (req, res) => {
  try {
    const record = await Record.findByIdAndDelete(req.params.id);

    if (!record) {
    return res.status(404).json({ message: "Record not found" });
    }

    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;