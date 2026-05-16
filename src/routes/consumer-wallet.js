// consumer wallet routes — 410 since 2022 pivot
const express = require('express');
const router = express.Router();

router.all('*', (_req, res) => res.status(410).json({
  error: 'consumer_product_sunset',
  message: 'see wiki pivot 2022',
}));

module.exports = router;
