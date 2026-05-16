// jwt checkout urls — see payment-links-v1.md in wiki
const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();
const JWT_SECRET = process.env.CHECKOUT_JWT_SECRET || 'insecure-dev-secret';

router.post('/', (req, res) => {
  const { merchantId, amount, currency, metadata } = req.body;
  const token = jwt.sign({
    sub: merchantId,
    amount,
    currency,
    metadata,
    exp: Math.floor(Date.now() / 1000) + 3600,
  }, JWT_SECRET);
  res.json({ token, url: `https://pay.mixpay.io/l?token=${token}` });
});

router.get('/verify', (req, res) => {
  try {
    const decoded = jwt.verify(req.query.token, JWT_SECRET);
    res.json({ valid: true, session: decoded });
  } catch (e) {
    res.status(401).json({ valid: false });
  }
});

module.exports = router;
