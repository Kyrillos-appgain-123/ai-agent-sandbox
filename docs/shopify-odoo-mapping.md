# Shopify -> Odoo 17 order mapping (draft)

Direction: Shopify -> Odoo. Trigger: webhook `orders/create`. Auth: HMAC header check on Shopify side; Odoo API key `<ODOO_API_KEY>` (placeholder).

| Shopify field | Odoo model.field | Notes |
|---|---|---|
| order.id | sale.order.client_order_ref | Idempotency key; skip if exists |
| order.name | sale.order.origin | e.g. #1001 |
| order.created_at | sale.order.date_order | UTC |
| customer.email | res.partner.email | Match partner by email, else create |
| customer.first_name + last_name | res.partner.name | |
| shipping_address.* | res.partner (delivery) street, city, zip, country_id | Map country code to country_id |
| line_items[].sku | product.product.default_code | Unknown SKU -> error queue |
| line_items[].quantity | sale.order.line.product_uom_qty | |
| line_items[].price | sale.order.line.price_unit | |
| total_discounts | sale.order.line (discount line) | Assumption |
| currency | sale.order.pricelist_id | Assumption: pricelist per currency |

## Error handling
- Retry with backoff, max 5 attempts.
- After a timeout, search Odoo by client_order_ref before resending.
- Unmapped SKU or partner failure: dead-letter queue and alert.

## Open questions
- Who owns product master data (Shopify or Odoo)?
- Are taxes computed in Shopify or Odoo?

Status: draft design only; nothing implemented, tested or deployed.
