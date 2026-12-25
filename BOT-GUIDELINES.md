
## The shop, the seller page and the test payment (24 December 2026)
- The app's Shop has three views: the front (`#/store`: a door for each brand, then a shelf from each), one brand's own shop (`#/store?c=Ampor`, `?c=home` for Syzygy Living), and a plain list (`#/store?a=1`, `?p=500`). Keep them calm: one picture, one name, one price, one button.
- Selling lives apart from shopping, at `sell.html`: who does what, the listing maker (`sell.js`, nothing leaves the device until the maker sends it) and eight lessons. Each lesson has its own link (`sell.html#pictures`, `#words`, `#price`, `#page`, `#orders`, `#returns`, `#found`, `#big`), so its video can point to it.
- The test checkout can open Razorpay's test page. `worker/src/pay.js` accepts only a key that begins `rzp_test_`. Real payments are a separate piece of work. Never paste a key into this repo or a chat.
- No video box goes on a page before its video exists.

### Videos to make later (YouTube, one job each, about a minute)
For shoppers: 1. Find something and see who made it. 2. Bag, brand checkout and what happens next. 3. Return something. 4. Check a page with Boot before you pay. 5. Search by reason, in Hindi or English.
For makers: 6. Apply to Zeroing. 7. Make your first listing. 8. Take pictures on your phone. 9. Write words people believe. 10. Set one honest price. 11. What your own page must say. 12. Pack and send an order. 13. When something goes wrong. 14. Be found in search. 15. Say yes to a big order.
Settle the words against the live page first, then film once.

## Makers adding their own things (24 December 2026)
- `sell.html`: a maker pastes a link and `/api/listings/read` fills the form from that one public page; "Pick from my whole shop" uses `/api/listings/find`. Only public pages are read, never a shop's own API, and a refusal is respected.
- What a page says about who, where and how is offered as "Your page says", never filled in silently. The maker decides.
- Up to 8 pictures for each thing: from the page, or from the phone (made smaller there first). The first is the main one.
- Nothing is public until an account marked staff says yes, on the team's desk (`desk.html`). Changed words, pictures or link wait again, and the version people see stays up until then. A price, and "sold out", change at once and are written down.
- Each listing says how a buyer reaches the maker (an email, a phone number or Instagram, the maker's choice), the town it is sent from, and its size. MRP and country of origin can be added.
- A maker may have only an Instagram page. It is kept as `@name`, never as if instagram.com were theirs, and many things can share that one link.
- Where a price came from: "Price read on" only when the daily reading read it. Otherwise "Price given by the maker on", with the date.
- Pictures from phones: about 180 KB each, 12 MB for one maker, 250 MB in all.
- Live ones reach the app from `/api/listings/live`, join the daily price reading, and use the same rating rule as everyone.
- `pictures.json` holds each thing's pictures, made with the prices. The app loads it only when a thing is opened.
- Category tags and pickers are small (34px, with more room to tap around them). Never let a page show its own code: `gallery.py` checks every shelf for it.

## Protected names (GI tags)
- The list lives in `zeroingnow.com/public/app/names.json` (580 of 822, from Wikipedia's copy of the register) and `worker/src/gi.gen.js`. Say "we have listed 580 so far", never that it is complete.
- A tag protects the name of a place's work. It never proves that this one is real, and it doesn't say who made it. Boot asks for the registered user's number; it doesn't judge.
- No years beside protected names: the copy we have gives financial years, and they were wrong for dozens. Bring them back only from registration dates.
- "Makers who do work like this" comes from a maker's own craft, things and line. It never says they hold the name. Where we know none: "We don't know a maker of this yet."
- "Things like this" is a search, not a claim that the thing is the protected one.
- The thirty ideas are ours. Never call them forecasts.

## The map of India
- One component (`app/india/map.js`) serves Boot and the app. Outline: Survey of India only. Never redraw it from another source, never crop Jammu and Kashmir, Ladakh or Arunachal Pradesh, and never add a dashed or "disputed" line. How it was made: `research/map/README.md`. `tests/test_map.mjs` guards the shape.
- What a district is known for comes from the official One District One Product list, not from us. When the government publishes a new list, rebuild; don't add lines by hand.
- A maker shows only in a district we can point to. Delhi and Mumbai makers show for the city.

## Filters (`app/sift.js`, shared by Boot and the app)
- A choice appears only when it can split what is on the shelf, with the true number beside it. No fixed lists, no "Made in India" on a page where everything is.
- Colours, materials and "With" come from the thing's own name and address. If a page doesn't say it, the filter doesn't claim it.
- Filters belong to one shelf or one search. Change shelf and they start again. When nothing is left, show which choice to take off.

## Comments under reviews
- Anyone can answer a review, with a first name or none. Same rules as reviews: criticism stays, abuse is starred, threats, phone numbers and links are held back.
- Three different connections reporting a comment hide it until a person looks. Reports never hide a review: a brand could use that to bury criticism.
- Never write, seed or "start off" a review or a comment. An empty box is honest.
- Only the phone that wrote something can take it down. We keep the fingerprint of its key, never the key.

## Khata, the book of memories
- Pages live on the person's phone. Nothing is sent unless they press "Give it to the India khata", and a person reads every page before it shows.
- Examples say plainly that we wrote them and that the family isn't real. Never publish an invented memory as someone's own.
- Never rewrite someone's words. Edit only with them, and only before print.
- Money: everyone whose page is in something sold shares what it earns. The share, price and date go to each writer first, and nothing is printed until they agree in writing. Never state a percentage in public until the owner has set one.
- Research lines name their source and say only what the source says.

## The team's desk (`app/desk.html`, `worker/src/desk.js`)
- One page for everything people send: help reports, messages from the app, brand appeals, suggested brands, listings, and reviews or comments held back. Only an account marked `staff` in the database can open it. Anything new that people can send must also show here, and be counted in `COUNT` in `desk.js`.
- A contact stays closed until someone presses "Show contact" for one item. Each opening is written in the `logbook` table: who, which item, when. Never add a contact to a list, a log or an email.
- The engine writes to contact@zeroingnow.com once an hour at most, with numbers and a link only. Mail that fails never spoils what a person was doing.
- A hidden review stays in the database, with who hid it and why. Never hide one because a brand dislikes it.
- An appeal's contact is deleted when someone presses Done.

## An old price beside a new one
- A price has "come down" only when it is below every price recorded before it. The old price shown is the lowest of those, never the highest. `get()` in `app/prices.js` decides this for Boot and the app.
- Until a thing has 30 days of readings, say "Lowest since" and its own first day.

## Say what you need (`app/need.js`, shown by `public/app/say.js` in the website)
- How people say things lives in the word lists at the top. When a sentence is misread, add it to `tests/fixtures/need.mjs` first, then add the word.
- Every reason must be something we hold. "The maker is in Kutch" is not "made in Kutch". What we don't know is said under "Good to know".
- An allergy is never promised away. A name that doesn't mention peanuts proves nothing.
- If we don't have it, say so. Never fill the three with something else without saying which part doesn't fit.
