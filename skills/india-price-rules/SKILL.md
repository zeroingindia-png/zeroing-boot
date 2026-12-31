---
name: india-price-rules
description: Show prices, MRP and discounts honestly on an Indian online shop under the rules in force since 1 January 2027. Use when setting a sale, a crossed-out price, a "% off" label or a bundle offer, or when checking a Shopify or other product page.
---

# Prices on an Indian online shop

A guide for small brands, not legal advice. Open the official text on the day you use this: rules change.

## The two rules that matter

1. **The prior price.** Rule 4(13) of the Consumer Protection (E-Commerce) Rules, 2020, added by notification G.S.R. 789(E) of 9 September 2026 and in force since 1 January 2027. When a shop or a seller announces a price reduction, it shows the prior price beside the reduced price. The prior price is the lowest price of the last 30 days before the announcement. It is not the MRP.
2. **The MRP.** The Legal Metrology (Packaged Commodities) Rules, 2011: a packed product carries its maximum retail price, inclusive of all taxes, and rule 6(10) asks e-commerce companies to show the pack's declarations on the page too (all but the month and year of packing). Nobody may sell above it.

## What isn't settled

Say so when it comes up, and suggest a lawyer:
- whether the prior price means the lowest of the whole 30 days (the government's press release reads it so) or the price on one day 30 days before
- how it applies to a product listed for less than 30 days
- whether "buy 2 get 1", a coupon or a free gift counts as announcing a price reduction. The rule doesn't mention them

## The order of work

1. **Read, don't change.** List every product: the price people pay, the crossed-out price, any "% off" label, and what the pack says. Ask the founder for the printed MRP and the lowest price of the last 30 days. Never guess either.
2. **Sort each product:**
   - The crossed-out number is the MRP or a number nobody paid: take it away.
   - A real cut: cross out the lowest price of the last 30 days, and say so in words. "Lowest price in the last 30 days: ₹810".
   - No cut: show one price.
3. **Keep the MRP on the page as plain words:** "MRP ₹799 (inclusive of all taxes)". Never crossed out. For a bundle, "MRP ₹799 per jar".
4. **Save a copy first:** every old price and description, in a file the founder keeps.
5. **Show the exact change and wait for a yes.** Then do one product, open its live page, and only then do the rest.
6. **Check the live page, not the admin:** product page, shop list, cart, home page banner, search result and ads. Shops keep old copies for a few minutes.
7. **Make the words agree.** The banner, the ad and the discount at checkout say the same offer.

## On Shopify, without touching code

- The crossed-out number is the variant's **Compare-at price**. Empty it and most themes also drop the "% off" label. Check yours.
- The MRP line goes in the product description. Products > tick them > Bulk edit changes many at once.
- To show the 30-day price beside a sale, use a metafield and a custom block: https://zeroingnow.com/boot/shopify.html

## Never

- Invent a "was" price, or raise a price so that it can be cut.
- Call an everyday price a sale.
- Say "limited time" when it isn't.

## Hand back

A table: product, price now, crossed out now, printed MRP, lowest in 30 days, what to change. Then the exact words to paste, and what a lawyer should confirm. If Boot's connector is on, use `price_history` for the lowest price Boot has seen since 23 December 2026. It sees listed prices, not coupons, so the founder's own records come first.

Official texts: the Gazette notification CG-DL-E-10092026-276125 (search it on egazette.gov.in) and https://consumeraffairs.nic.in
