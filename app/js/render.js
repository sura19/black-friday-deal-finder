// Renders the deal board: the cards, the search box, the filters and the
// sort. Every control re-renders from the same state, so what the
// screenshots show is exactly what the code does — no hidden state.

import { deals, STORES, CATEGORIES, CHECKED_LABEL } from "./data.js";
import { discountPct, savings, verdict, money } from "./verdict.js";

export const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  verdictOnly: false,
  sort: "discount",
};

const SORTS = {
  discount: { label: "Biggest discount", fn: (a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a) },
  savings: { label: "Biggest saving ($)", fn: (a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a) },
  priceAsc: { label: "Lowest price", fn: (a, b) => a.price - b.price },
  priceDesc: { label: "Highest price", fn: (a, b) => b.price - a.price },
  name: { label: "Name A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
};

export function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  return deals
    .filter((d) => (state.category === "All" ? true : d.category === state.category))
    .filter((d) => (state.store === "All" ? true : d.store === state.store))
    .filter((d) => discountPct(d) >= state.minDiscount)
    .filter((d) => (state.verdictOnly ? verdict(d).tier === "true" : true))
    .filter((d) =>
      q === "" ? true : (d.title + " " + d.store + " " + d.category).toLowerCase().includes(q),
    )
    .sort(SORTS[state.sort].fn);
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(d) {
  const v = verdict(d);
  const pct = discountPct(d);
  return `<article class="card" data-id="${d.id}">
    <a class="card-link" href="#/deal/${d.id}" aria-label="${esc(d.title)} at ${d.store}">
      <div class="card-top">
        <span class="store">${d.store}</span>
        <span class="cat">${d.category}</span>
      </div>
      <h3>${esc(d.title)}</h3>
      <div class="prices">
        <span class="sale">${money(d.price)}</span>
        <span class="was">${money(d.was)}</span>
        <span class="off">−${pct}%</span>
      </div>
      <div class="card-bottom">
        <span class="verdict verdict-${v.tier}">${v.label}</span>
        <span class="save">Save ${money(savings(d))}</span>
      </div>
      <div class="checked">Checked ${CHECKED_LABEL} · ${esc(d.source)}</div>
    </a>
  </article>`;
}

function chipGroup(label, name, options, current) {
  const chips = options
    .map(
      (o) =>
        `<button type="button" class="chip${o === current ? " active" : ""}" data-group="${name}" data-value="${esc(o)}">${esc(o)}</button>`,
    )
    .join("");
  return `<div class="filter-group"><span class="filter-label">${label}</span><div class="chips">${chips}</div></div>`;
}

export function renderBoard(root) {
  const list = visibleDeals();
  const trueCount = deals.filter((d) => verdict(d).tier === "true").length;
  const avg = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / deals.length);
  const totalSave = Math.round(deals.reduce((s, d) => s + savings(d), 0));
  const top = list[0];
  const topHtml = top
    ? `<a class="feature" href="#/deal/${top.id}" aria-label="Top deal: ${esc(top.title)} at ${top.store}">
      <span class="feature-text">
        <span class="feature-eyebrow">Top deal on this board · ${top.store}</span>
        <span class="feature-title">${esc(top.title)}</span>
        <span class="feature-prices"><span class="sale">${money(top.price)}</span><span class="was">${money(top.was)}</span><span class="off">−${discountPct(top)}%</span><span class="save">Save ${money(savings(top))}</span></span>
      </span>
      <span class="feature-go">View deal →</span>
    </a>`
    : "";
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Black Friday · Nov 28, 2026</p>
      <h1>Real deals, checked today.</h1>
      <p class="lede">Every price checked Nov 28, 2026 at its store — re-checked tonight. Each badge says honestly if it is a true low.</p>
      <dl class="stats">
        <div><dt>Deals</dt><dd>${deals.length}</dd></div>
        <div><dt>Stores</dt><dd>${STORES.length}</dd></div>
        <div><dt>True deals</dt><dd>${trueCount}</dd></div>
        <div><dt>Average cut</dt><dd>${avg}%</dd></div>
        <div><dt>Total saved</dt><dd>$${totalSave.toLocaleString("en-US")}</dd></div>
      </dl>
      ${topHtml}
    </section>
    <section class="controls" aria-label="Search and filter deals">
      <label class="search"><span>Search</span><input id="q" type="search" placeholder="Try “AirPods”, “TV”, “Dyson”… " value="${esc(state.query)}" autocomplete="off"></label>
      ${chipGroup("Category", "category", ["All", ...CATEGORIES], state.category)}
      ${chipGroup("Store", "store", ["All", ...STORES], state.store)}
      <div class="filter-group">
        <span class="filter-label">Min. discount</span>
        <div class="chips">${["0", "30", "40", "50"].map((o) => `<button type="button" class="chip${o === String(state.minDiscount) ? " active" : ""}" data-group="minDiscount" data-value="${o}">${o === "0" ? "Any" : o + "%+"}</button>`).join("")}</div>
        <span class="filter-label filter-label-inline">Sort</span>
        <select id="sort" aria-label="Sort deals">
          ${Object.entries(SORTS).map(([k, s]) => `<option value="${k}"${k === state.sort ? " selected" : ""}>${s.label}</option>`).join("")}
        </select>
        <label class="toggle"><input id="trueOnly" type="checkbox"${state.verdictOnly ? " checked" : ""}> True deals only</label>
      </div>
    </section>
    <p class="count" role="status">${list.length} deal${list.length === 1 ? "" : "s"}${list.length === deals.length ? "" : " of " + deals.length} · sorted by ${SORTS[state.sort].label.toLowerCase()}</p>
    <section class="grid" aria-label="Deals">
      ${list.length ? list.map(cardHtml).join("") : `<p class="empty">No deals match those filters. <button type="button" id="clearFilters">Clear the filters</button> to see all ${deals.length} deals.</p>`}
    </section>
    <section class="how">
      <h2>How the verdict works</h2>
      <ul>
        <li><span class="verdict verdict-true">True deal</span> — a best-ever price the sources name, or 55% off or more.</li>
        <li><span class="verdict verdict-strong">Strong deal</span> — 40–54% off, but no record low.</li>
        <li><span class="verdict verdict-good">Good deal</span> — 30–39% off.</li>
        <li><span class="verdict verdict-fair">Fair deal</span> — 20–29% off.</li>
        <li><span class="verdict verdict-routine">Routine sale</span> — under 20% off. Not a bargain, and we say so.</li>
      </ul>
      <p>Prices move all day on Black Friday — check the price at the store's checkout before you buy. Each deal links to the product search at its store, and its page names where the price was read and when.</p>
    </section>`;
}
