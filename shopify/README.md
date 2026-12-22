# Boot price tag for Shopify

A theme app extension with one block: "Lowest price in the last 30 days", shown on a product page only while the product is discounted.

Where the number comes from, in order:
1. The shop's own figure, in the product metafield `custom.lowest_price_30_days` (Decimal, in rupees).
2. Boot's daily public record, only for shops Boot already reads, and only once 30 full days are covered. Boot's record began on 23 December 2026, so this starts on 22 January 2027.
3. Otherwise nothing is shown.

It sees listed prices, not coupon codes. The shop stays responsible for what its page says.

To publish: create an app in a Shopify Partner account, put its client ID in `shopify.app.toml`, then run `shopify app dev` against a development store and `shopify app deploy`. It has not been run on a live store yet.
