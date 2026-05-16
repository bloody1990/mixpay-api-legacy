/**
 * mixpay monolith — final entry before prod shutdown nov 2025
 */
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const invoiceRoutes = require('./routes/invoices');
const checkoutSessionRoutes = require('./routes/checkout-sessions');
const consumerWalletRoutes = require('./routes/consumer-wallet');
const connectorRoutes = require('./routes/connectors');
const nftRoutes = require('./routes/nft');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mixpay-api-legacy' });
});

app.use('/api/v1/invoices', invoiceRoutes);
app.use('/api/checkout/sessions', checkoutSessionRoutes);
app.use('/api/v0/wallet', consumerWalletRoutes);
app.use('/internal/connectors', connectorRoutes);
app.use('/api/v0/nft', nftRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`mixpay-api-legacy on :${PORT}`));

module.exports = app;
