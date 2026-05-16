# mixpay-api-legacy

node monolith. we turned off prod on nov 12 2025 after the strangler finally ate everything. repo is read-only but kept around because incident searches still hit it.

replacement services: mixpay-payments-api, exchange repos, wallet-connector, data-exports.

## what was in here

started as the consumer wallet api (2021), grew invoices + iframe checkout (2022), binance/coinbase lived in-process (2023-24), then we proxied payment-links to csharp while the rest rotted.

mongo + redis stack. not azuresql.

```bash
npm install && npm run dev   # :4000 if you really need to grep old handlers
```

## paths people still grep

- `src/routes/invoices.js` — pdf invoice era
- `src/routes/checkout-sessions.js` — jwt checkout urls (`pay.mixpay.io/l?token=`)
- `src/routes/consumer-wallet.js` — returns 410 since 2022 pivot
- `src/connectors/binance.js` — moved to go, see MPAY-INC-41 for the logging mess we had
- `src/nft/` — hackathon code, never shipped
- `experiments/graphql/` — rfc-025 spike, rest won

changelog in CHANGELOG.md. migration-runbook-v3.md is from the double-route incident, don't follow it literally.

markus
