migration runbook v3

written after MPAY-INC-88 (nov 2024). don't dual-route transfers — we burned ourselves in staging.

routing near the end:
- /api/v1/invoices → monolith legacy merchants
- /api/checkout/sessions → monolith  
- /v1/payment-links → csharp

monolith off nov 2025. rollback section irrelevant.

markus
