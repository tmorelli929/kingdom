# Porchlight — websites for Triangle tradespeople who don't have one

Working name. Search found no Raleigh web firm called Porchlight (one Atlanta studio uses it). Check the NC Secretary of State name search before filing anything.

## The bet

Thousands of owner-run trade businesses in Wake County (pressure washing, lawn care, cleaning, handyman) get work only through Thumbtack, Angi, Facebook and word of mouth. Thumbtack charges them for every lead. A simple site with click-to-call, a quote form and a Google listing that points to it gives them leads nobody else takes a cut of.

We don't pitch them a website. We show them theirs, already built, before they pay anything.

## Offer

| | |
|---|---|
| **Launch** | $349 one-time, paid only after they approve the finished site |
| **Care plan** | $29/month: hosting, SSL, up to 30 min of edits a month, quote-form inbox, a Google Business Profile check each quarter |
| **Domain** | Passed through at cost (~$11/yr at Cloudflare), registered in the client's name |
| **Guarantee** | Don't like the preview? You owe nothing. Cancel the care plan anytime and keep your site files. |

Why this price: freelancer sites for small businesses usually run $1,000–$5,000 and agencies start higher, while DIY builders are $16–$40/month plus the owner's time. $349 is an easy yes for someone who pays Thumbtack $15–$60 per lead. One booked job covers it.

## Economics

| Item | Cost |
|---|---|
| Hosting (Cloudflare Pages, commercial use allowed on the free plan) | $0 |
| Quote forms (Web3Forms free tier) | $0 |
| Payments (Stripe Payment Links) | 2.9% + 30¢ |
| Build labor | Claude generates the site; Thomas reviews it in 5 minutes |
| **Gross margin** | ~96% on launch, ~95% on care |

Path:
- **First $100:** one launch sale ($349). Target: inside 3 weeks of the first calls.
- **$1,000/month profit:** ~20 care clients ($580/mo) plus ~2 launches a month ($700). Roughly 60–80 client conversations over 3–4 months at a 15–25% close rate on show-the-site outreach. That close rate is an assumption until we measure it.
- **$10,000/month:** doesn't happen at $29/month with one part-time founder. It needs either ~200 care clients plus a part-time contractor for edits and calls, or upsells (Google Business Profile management at $99–$199/mo, review-request automation). Revisit once we have 10 paying clients and real numbers.

## Division of labor

**Claude (no Thomas time):** prospect research, site builds, preview screenshots, personalized scripts, follow-up drafts, edits for care clients, ledger, weekly review of what's working.

**Thomas (target: one "power hour" a week):**
1. One-time setup (~45 min): Stripe account, Cloudflare account, a dedicated Google Voice number, and a business Gmail.
2. Weekly: call or text the 10 prospects in `prospects/`, and send them the preview screenshot Claude made.
3. Per sale: 5-minute review of the site, send the Stripe link, drag the folder into Cloudflare Pages.

## Guardrails

- **Cisco:** nothing here touches networking, Cisco customers, partners or employer information. Work only on personal time and devices. Before the first sale, read the outside-activities section of the current Code of Business Conduct and disclose if it asks you to.
- **Honesty:** previews use only facts the business already published (name, phone, services, public reviews). No made-up reviews, no "licensed & insured" unless they say so. The fictional sample in `template/sample.json` is clearly a sample and never shown as a client.
- **Preview sites with a real business's name stay private.** We send screenshots to the owner only. Nothing goes live under their name until they say yes.

## Files

- `template/build.mjs`: JSON in, finished one-page site out (`node template/build.mjs prospects/<slug>.json`)
- `prospects/prospects.csv`: target list with research status
- `outreach/`: call, text and follow-up scripts
- `ops/`: setup checklist and delivery SOP
- `LEDGER.md`: money, experiments, decisions
