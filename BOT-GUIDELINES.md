
## The shop, the seller page and the test payment (24 December 2026)
- The app's Shop has three views: the front (`#/store`: a door for each brand, then a shelf from each), one brand's own shop (`#/store?c=Ampor`, `?c=home` for Syzygy Living), and a plain list (`#/store?a=1`, `?p=500`). Keep them calm: one picture, one name, one price, one button.
- Selling lives apart from shopping, at `sell.html`: who does what, the listing maker (`sell.js`, nothing leaves the device until the maker sends it) and eight lessons. Each lesson has its own link (`sell.html#pictures`, `#words`, `#price`, `#page`, `#orders`, `#returns`, `#found`, `#big`), so its video can point to it.
- The test checkout can open Razorpay's test page. `worker/src/pay.js` accepts only a key that begins `rzp_test_`. Real payments are a separate piece of work. Never paste a key into this repo or a chat.
- No video box goes on a page before its video exists.

### Videos to make later (YouTube, one job each, about a minute)
For shoppers: 1. Find something and see who made it. 2. Bag, brand checkout and what happens next. 3. Return something. 4. Check a page with Boot before you pay. 5. Search by reason, in Hindi or English.
For makers: 6. Apply to Zeroing. 7. Make your first listing. 8. Take pictures on your phone. 9. Write words people believe. 10. Set one honest price. 11. What your own page must say. 12. Pack and send an order. 13. When something goes wrong. 14. Be found in search. 15. Say yes to a big order.
Settle the words against the live page first, then film once.
