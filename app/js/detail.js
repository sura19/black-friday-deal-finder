// The deal page: one deal in full, why its verdict is what it is, and the
// same product at the other stores so a shopper can compare before buying.

import { deals, CHECKED_LABEL } from "./data.js";
import { discountPct, savings, verdict, verdictWhy, money, sameProduct } from "./verdict.js";

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function checkedTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }) + " WIB";
}

export function renderDetail(root, id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    root.innerHTML = `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p>`;
    return;
  }
  const v = verdict(deal);
  const pct = discountPct(deal);
  const others = sameProduct(deals, deal);
  const othersHtml = others.length
    ? `<section class="compare">
        <h2>Same product at other stores</h2>
        <table>
          <thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Cut</th><th></th></tr></thead>
          <tbody>
            ${[deal, ...others]
              .sort((a, b) => a.price - b.price)
              .map(
                (d, i) => `<tr${d.id === deal.id ? ' class="here"' : ""}>
                  <td>${d.store}${i === 0 ? ' <span class="cheapest">cheapest</span>' : ""}</td>
                  <td>${money(d.price)}</td>
                  <td>${money(d.was)}</td>
                  <td>−${discountPct(d)}%</td>
                  <td>${d.id === deal.id ? "This page" : `<a href="#/deal/${d.id}">View</a>`}</td>
                </tr>`,
              )
              .join("")}
          </tbody>
        </table>
        <p class="fine">Prices checked ${CHECKED_LABEL}. The cheapest row is the lowest price found today — a one-cent gap still counts, and a tie means both stores match.</p>
      </section>`
    : "";
  root.innerHTML = `
    <p class="back"><a href="#/">← All deals</a></p>
    <article class="detail">
      <div class="detail-top">
        <span class="store">${deal.store}</span>
        <span class="cat">${deal.category}</span>
        ${deal.best ? '<span class="best">Best price ever</span>' : ""}
      </div>
      <h1>${esc(deal.title)}</h1>
      <div class="detail-prices">
        <div><span>Sale price</span><strong>${money(deal.price)}</strong></div>
        <div><span>Usual price</span><strong class="was-big">${money(deal.was)}</strong></div>
        <div><span>You save</span><strong>${money(savings(deal))} (−${pct}%)</strong></div>
      </div>
      <p class="verdict-line"><span class="verdict verdict-${v.tier}">${v.label}</span> ${esc(verdictWhy(deal))}</p>
      <p class="note">${esc(deal.note)}</p>
      <p class="actions">
        <a class="cta" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
      </p>
      <dl class="facts">
        <div><dt>Store</dt><dd>${deal.store}</dd></div>
        <div><dt>Category</dt><dd>${deal.category}</dd></div>
        <div><dt>Checked</dt><dd>${checkedTime(deal.checked)}</dd></div>
        <div><dt>Price read in</dt><dd>${esc(deal.source)}</dd></div>
      </dl>
      ${othersHtml}
      <p class="fine">Prices change through Black Friday — confirm the price at checkout. The link opens the store's own search for this product.</p>
    </article>`;
}
