const express = require('express');
const router = express.Router();
const Income = require('../models/Income');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, async (req, res) => {
  const items = await Income.find({ user: req.userId });
  res.json(items);
});
router.post('/', auth, async (req, res) => {
  const income = new Income({ ...req.body, user: req.userId });
  await income.save();
  res.json(income);
});
module.exports = router;
