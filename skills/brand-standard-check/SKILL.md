---
name: brand-standard-check
description: Check a small Indian brand's website, labels and listings for claims it cannot prove, unfair prices, missing seller information and dark patterns, against Indian consumer rules and the Zeroing standard. Use before promoting, pitching press, or listing on a marketplace.
---

# Brand standard check

Read the brand's own pages: home, three product pages, About, FAQ, shipping and returns, and contact. If the connector is installed, start with `claim_scan` and `audit_site`. Look at the live pages, not the admin, and compare them with each other: one review shown three times, two different star ratings, or a banner that says "Buy 1 Get 1" while the checkout gives something else are all findings.

## 1. Claims: can the brand show proof?

For every strong claim, write the claim, where it appears, the proof needed, and a verdict: **keep**, **reword** or **remove**.

| Claim type | Proof needed |
| --- | --- |
| "Clinically proven", "dermatologically tested" | test report naming the lab, the sample and the date |
| "Certified organic", "FDA approved", "ISO certified", "GMP" | certificate number from the certifying body. Note: India's CDSCO and FSSAI license products; they don't "approve" a brand |
| "100% natural", "chemical-free", "toxin-free" | usually can't be proven (everything is a chemical): reword |
| "No.1", "best", "India's first" | an independent ranking or market data, dated |
| Health effects (cures, heals, treats) | not allowed for cosmetics and most foods: remove |
| "Handmade", "handloom", "made in <place>" | who made it and where; the founder can confirm first-hand |
| "Sustainable", "eco-friendly", "plastic-free" | the specific practice and who checked it |

## 2. Prices and offers

- No invented "was" price to make a discount look bigger. Since 1 January 2027 a price cut is shown beside the lowest price of the last 30 days, not beside the MRP. The MRP stays on the page as plain words. For the full steps use `india-price-rules`.
- The ad, the product page and the checkout show the same price and offer.
- Taxes, shipping and COD fees are shown before payment.
- A countdown timer must be real; "only 2 left" must be true.

## 3. Information shoppers must see (Consumer Protection (E-Commerce) Rules, 2020, as amended)

- Seller name, address and contact.
- A grievance officer with name and contact. Complaints are acknowledged in 48 hours and resolved within one month.
- Return, refund, exchange, warranty, delivery and payment terms.
- Country of origin. For imports, the importer's details.
- MRP, net quantity and best-before or expiry date, where they apply.
- **Added by the 2026 amendment, in force since 1 January 2027:** the prior price beside any announced price cut; the legal name, address, website, customer care and grievance officer's email, landline and mobile; sponsored listings clearly marked; a yearly self-audit for dark patterns with the certificate on show; a partner in the National Consumer Helpline's convergence process. Read the official text before you advise: G.S.R. 789(E), 9 September 2026.

## 4. Dark patterns (CCPA Guidelines for Prevention and Regulation of Dark Patterns, 2023)

Check for all 13 specified patterns:
- false urgency
- basket sneaking
- confirm shaming
- forced action
- subscription trap
- interface interference
- bait and switch
- drip pricing
- disguised advertisement
- nagging
- trick question
- SaaS billing
- rogue malware

## 5. Zeroing standard (how good brands earn trust)

1. **Origin:** who makes it, and where.
2. **Honesty:** proof behind every claim.
3. **Craft:** show how it's made.
4. **Design:** original work, not white-label stock.
5. **Culture:** rooted in a real tradition, made for daily life.
6. **Sustainability:** specific practices, with who checked them.
7. **Price:** one honest price.
8. **Openness:** share what you learn with other small brands.

## Output

A table of every finding: what, where, rule or standard, risk (high, medium or low), and the fix in the brand's own voice. Ask the founder before changing anything live. This is not legal advice; link the official text and suggest a lawyer for anything high-risk.

Official texts:
- CCPA dark patterns: https://pib.gov.in/PressReleasePage.aspx?PRID=1983994
- ASCI influencer guidelines: https://www.ascionline.in/social/
- E-Commerce Rules: https://consumeraffairs.nic.in

## How much a product page tells a shopper

36 yes-or-no checks, the same for every brand: 24 essentials that decide the medal, and 12 that go further. They rate what the page tells a shopper, not how good the product is. Leave out checks that don't apply (shelf life for a shirt) and count the rest.

1. **Who made it:** maker or marketer with address; country of origin; the town, workshop or people; customer care contact
2. **What it is:** full ingredients or materials; amounts or measurements; net quantity; how it is made
3. **Using it:** how to use or care for it; who it suits; allergens, cautions or limits; best before or shelf life
4. **Honest claims:** proof beside every bold claim; the practice behind any green claim; a licence number; who tested it, by name
5. **The price:** one clear price; MRP with taxes; no countdowns or pressure; the lowest price of the last 30 days beside a discount (required in India since 1 January 2027)
6. **After you pay:** delivery time or cost; returns in days; ways to pay; buyer reviews
7. **Goes further (12):** a maker credited by name; where a complaint goes; where the main material comes from; how to store or repair it; what the packaging is; vegetarian or vegan; price per 100 g, ml or piece; how to cancel; when a refund arrives; who pays for a return; where it is delivered; common questions

**Tells you a lot:** two in three answers or more. **Tells you some:** half or more. **Leaves a lot out:** less than half. It is about the page, not how good the product is.

For each miss, write the exact line to add and leave a blank such as [your address] where only the brand knows the fact. Never invent a licence number, test or claim. If the Boot connector is on, use `check_product` for the count.
