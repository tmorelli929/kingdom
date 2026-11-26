# Setup (one time, about 45 minutes, Thomas)

Do these from a personal device and account, not anything Cisco-issued.

1. **Business Gmail** (5 min): create a dedicated address for the business. Use it for everything below.
2. **Google Voice number** (5 min): voice.google.com, free. All outreach texts and calls go from this number.
3. **Stripe** (15 min): stripe.com, sole proprietor, link your personal checking. Create two Payment Links:
   - "Website launch": $349 one-time
   - "Website care plan": $29/month subscription
4. **Cloudflare** (10 min): create a free account. Pages → "Upload assets" is the drag-and-drop deploy. Registrar is where client domains are bought at cost.
5. **Web3Forms** (2 min): get a free access key with the business Gmail. Send it to Claude so new sites have a working quote form.

Total recurring cost: $0. Stripe takes its fee only when money comes in.

# Delivery (per client)

1. **Collect:** final phone, email for quote requests, services and prices they want shown, 2–3 real reviews (screenshot from Google or Facebook), logo or truck photo if they have one, and their preferred domain.
2. **Build:** Claude updates `prospects/<slug>.json` and runs `node template/build.mjs prospects/<slug>.json`. Thomas does a 5-minute check on his phone.
3. **Get paid:** send the launch Stripe link. Don't deploy before payment clears.
4. **Deploy:** Cloudflare Pages → Create project → Upload the `dist/<slug>` folder. Add the custom domain.
5. **Google:** text the owner the steps to add the website to their Google Business Profile (Claude writes them per client).
6. **Care plan:** send the $29/month link the same day. Log both payments in `LEDGER.md`.
7. **Day 30:** check in by text: "Getting any calls from the site?" Ask happy clients for a referral and a review.

# Monthly care (Claude does the work, Thomas forwards requests)

- Clients text edit requests to the Google Voice number. Thomas pastes them to Claude, Claude edits the JSON and rebuilds, Thomas re-uploads (2 min).
- Quarterly: Claude drafts a Google Business Profile check for each client (hours, photos, review replies) for Thomas to text over.
