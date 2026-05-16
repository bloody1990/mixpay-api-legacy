const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  merchantId: String,
  amount: String,
  currency: String,
  asset: String,
  settlementAddress: String,
  status: { type: String, default: 'pending' },
  pdfUrl: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = { Invoice: mongoose.model('Invoice', invoiceSchema) };
