const express = require('express');
const router = express.Router();

// Utility: validate numbers
const validateNumbers = (a, b) => {
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  if (isNaN(numA) || isNaN(numB)) {
    throw new Error('Invalid numbers provided');
  }
  return { a: numA, b: numB };
};

// Routes
router.post('/add', (req, res) => {
  try {
    const { a, b } = validateNumbers(req.body.a, req.body.b);
    res.json({ result: a + b });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/subtract', (req, res) => {
  try {
    const { a, b } = validateNumbers(req.body.a, req.body.b);
    res.json({ result: a - b });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/multiply', (req, res) => {
  try {
    const { a, b } = validateNumbers(req.body.a, req.body.b);
    res.json({ result: a * b });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/divide', (req, res) => {
  try {
    const { a, b } = validateNumbers(req.body.a, req.body.b);
    if (b === 0) {
      return res.status(400).json({ error: 'Division by zero' });
    }
    res.json({ result: a / b });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;