# What Boot has learned (read this before changing anything)

Every bot and person working on Boot reads this first and adds to it after each round of tests.

## From 100 simulated users (16 Dec 2026)
- **Never show an empty screen.** With a small catalogue, 38 of 55 Indian shoppers got nothing. Now Boot relaxes filters in a fixed order (budget, then values, then who it's for) and says what it relaxed.
- **Most small brands have no website.** 19 of 30 founders were blocked. Boot now accepts an Instagram handle, a marketplace link, or nothing at all.
- **What people asked for that Boot does not do yet** (most asked first): plus sizes, compare two products, export to the Gulf and UK, bulk wedding gifts, festival gifting, Tamil, Hindi and Bengali interfaces, wholesale prices and minimum orders, sample orders, free from fragrance, under ₹300, listing a brand on Boot, a wishlist, men's grooming, cash on delivery, prices in USD, AED and GBP.

## House rules that tests enforce
- Every brand card says whether it is a Zeroing brand or a brand we only admire. No disguised ads.
- Every number on screen has a source; prices carry the date they were read.
- Nothing is saved about a user unless they tick the box, and they can delete it.
- No text may run off the screen at 320, 360 or 390 px, in light or dark mode.
- One line top bar, three tabs at the bottom, large titles, controls at least 44 pt.

## Earlier Zeroing work this builds on
- The Zeroing standard (eight guidelines, how we find brands, how we market them): zeroingnow.com/standards
- Brands worth knowing (non-partners, sourced): zeroingnow.com/brands-we-admire
- Voice: start from a real Indian moment, one idea, sourced numbers, nothing against any brand.

## Weekly check, 22 Dec 2026 (five real brand pages: tea, kurta, wallet, glassware, skincare gel)
- **"Green" is often a product, not a claim.** A tea shop's cart drawer said "Green Teas" and the page failed sustainability. "Green" now counts only in eco phrases ("go green", "green packaging").
- **A named practice is not a vague word.** "Plant-based biodegradable pyramid bags" names the material, so it reads as a specific practice to verify, not a fail. Skincare "barrier repair" is not a repair service.
- **Makers are named in more than one way.** "Manufacturer is …" and "Name & Address of Manufacturer: …" now count on the label and for origin.
- **"MRP (incl. of all taxes)" counts as an MRP line**, and an unlabelled struck price ("Rs. 799 Rs. 385 52% Off") is read only when the % off matches the two numbers.
- **Handloom and GI helper:** a GI name (Kanchipuram, Banarasi, Chanderi …) or "handloom" without the Handloom Mark gives a question and an official place to look, never a verdict.
- Still open: menus that are not in a nav tag (e.g. a shop's mega-menu in a div) can still feed words like "terracotta" into culture; related-product rows can feed "glass bottle" into sustainability. Neither causes a fail today.

## 23 December 2026: security, counts and words
- **Only answer to names we wrote.** "/api/creators/constructor" reached JavaScript's own functions and handed back the engine's settings. Every table of actions is now read with `pick()`, and `tests/test_security.mjs` tries the trick on every door. The same hole was in a screen's address bar. Look for `table[name]` anywhere a stranger chooses the name.
- **A page needs its own rule.** The sign-in token sits in the browser, so one sneaked-in script could take it. Each page now says what may run on it, written by `scripts/stamp.mjs`. An inline handler such as `onerror=` stops working under that rule: use `data-ph` and `safe.js`.
- **One vote from one place.** "Helpful" could be pressed ten thousand times. Anything that counts needs a ceiling.
- **A page can talk to the model.** What the model says is shown only when its own quote carries it, and praise is dropped.
- **Two numbers for one thing means one is wrong.** Explore said 45 because it counted only brands with products. Counts are made once, at build, and the site bot compares them.
- **When a check fails, read it before believing it.** Two red marks today were the bots' own mistakes: one counted hidden headings, the other could not work under our new rule.
- **Read the back of the pack, not only the page.** Boxes on file held the maker's address and licence that the page left out. One also said "no animal-derived ingredients" above a list with pearl powder in it.
- **Words:** India is home, South East Asia is the first region we sell to. `docs/COPY.md` has the rules and eight readers; `tests/test_copy.mjs` checks what a machine can.

## 23 December 2026, later: real names, not made-up people
- Never show numbers about made-up people. If a page needs people, use real ones, with a name, a place and a source.
- Luxury here means time: how long it takes, who makes it, what can't be rushed. No hype words. Big pictures, few words.
- One data file (app/twelve.json), three uses: the page, the app and the carousel. Check the facts once, in one place.
- Before naming a person, look for news of them. One master weaver we read about had died twelve days earlier.
- Prices in plain numbers. Readers in South East Asia don't use lakh.
