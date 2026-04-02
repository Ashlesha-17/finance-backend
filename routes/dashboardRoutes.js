const express = require("express");
const router = express.Router();
const Record = require("../models/Record");

// 📊 Summary API
const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");

router.get("/summary", auth, authorizeRoles("admin", "analyst"), async (req, res) => {
  try {
    const income = await Record.aggregate([
      { $match: { type: "income" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const expense = await Record.aggregate([
      { $match: { type: "expense" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalIncome = income[0]?.total || 0;
    const totalExpense = expense[0]?.total || 0;

    res.json({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/category", auth, authorizeRoles("admin", "analyst"), async (req, res) => {
  const data = await Record.aggregate([
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ]);

  res.json(data);
});

module.exports = router;