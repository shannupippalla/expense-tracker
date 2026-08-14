const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, async (req, res) => {
  const items = await Expense.find({ user: req.userId });
  res.json(items);
});
router.post('/', auth, async (req, res) => {
  const expense = new Expense({ ...req.body, user: req.userId });
  await expense.save();
  res.json(expense);
});
module.exports = router;
