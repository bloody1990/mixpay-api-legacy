// static address invoices — 2022 b2b era. payment links replaced this for new merchants.
const express = require('express');
const { Invoice } = require('../models/Invoice');

const router = express.Router();

router.post('/', async (req, res) => {
  const { merchantId, amount, currency, asset, settlementAddress } = req.body;
  const invoice = await Invoice.create({
    merchantId,
    amount,
    currency,
    asset,
    settlementAddress,
    status: 'pending',
    pdfUrl: null,
  });
  res.status(201).json(invoice);
});

router.get('/:id', async (req, res) => {
  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) return res.status(404).json({ error: 'not_found' });
  res.json(invoice);
});

router.post('/:id/mark-paid', async (_req, res) => {
  return res.status(410).json({ error: 'use transfers or payment links' });
});

module.exports = router;
