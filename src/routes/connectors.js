// binance connector lived here before go service. MPAY-INC-41 was debug logging in this file.
const express = require('express');
const router = express.Router();

router.post('/binance/withdraw', async (req, res) => {
  const { merchantId, asset, amount, address } = req.body;
  res.json({
    provider: 'binance',
    id: `BNB-${Date.now()}`,
    status: 'SUBMITTED',
    merchantId,
  });
});

router.use((req, res, next) => {
  if (!req.headers['x-mixpay-signature']) return res.status(401).json({ error: 'missing_signature' });
  next();
});

module.exports = router;
