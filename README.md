# DealHound — Real Black Friday Deals, Checked Today

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/sura19/black-friday-deal-finder/rank.svg)](https://make.fun/leaderboard/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/sura19/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A deal finder for Black Friday 2026 — 60 real deals from Amazon, Best Buy, Target, Walmart, Kohl's and Newegg, every one found and checked by the agent on **Nov 28, 2026** (re-checked on the night of Nov 27–28 US time), each with its product, store, store link, sale price, usual price and check time. Average cut 44%, 22 true deals, $16,610 saved in total.

## What makes it a finder, not a list

- **Search that works** — type "AirPods", "TV" or "Dyson" and the board narrows live.
- **Filters that work** — by category (Audio, Computers, Gaming, Home, Kitchen, PC Parts, Phones, Toys, TVs, Wearables), by store, and by minimum discount (30%+, 40%+, 50%+).
- **Sorting** — biggest discount, biggest dollar saving, lowest or highest price, A–Z. The board opens sorted by biggest discount, so the best deals are first.
- **An honest verdict on every deal** — the badge says whether a deal is really a deal, by a rule printed on the site: a best-ever price the sources name, or 55%+ off, earns **True deal**; 40–54% is **Strong deal**; 30–39% **Good deal**; 20–29% **Fair deal**; under 20% is called a **Routine sale**, not dressed up as a bargain. Three deals on this board wear that last badge.
- **Same product, compared across stores** — AirPods Pro 3 at Amazon, Walmart and Target ($149 at all three), the Dyson V9 at three stores (Walmart $269.95, Target $269.99, Amazon $270), Beats Studio Pro at Best Buy ($149.99) and Walmart ($99), the TCL 65-inch at Amazon and Best Buy ($229.99 at both), and the Apple Watch Series 12 at Amazon ($299) and Best Buy ($329). Each deal page shows the product's price at every store on the board, cheapest first.
- **Every deal names its source and check time** — the roundup or list the price was read in, and the moment it was checked. Prices move all day on Black Friday, and the site says so.

## Run it

```sh
node serve.ts            # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library. It runs twice with byte-identical output.

## Files

- `app/index.html` — the page shell
- `app/css/style.css` — the midnight-sale design, desktop and phone
- `app/js/data.js` — the 60 checked deals
- `app/js/verdict.js` — the discount and verdict rules
- `app/js/render.js` — the board: cards, search, filters, sorting
- `app/js/detail.js` — the deal page and cross-store comparison
- `app/js/main.js` — boot and hash routing
- `main.ts` — the entry program
- `serve.ts` — a static server for testing
- `screenshots/` — 4 renders of the site running (desktop board, desktop deal, phone board, phone deal)
- `shots.json` — what each screenshot shows
- `vendor/makefun-frontend.ts` — copied from the kit, unchanged

## License

MIT — see `LICENSE`.
