// The verdict: is this really a deal? The rule is written on the site, so a
// shopper can see exactly how each badge was earned. A discount is only
// half the story — a "was" price the store inflated all year would still
// look big — so the top tier needs either a best-ever price the sources
// name, or a cut of 55% or more. Everything else is ranked by depth alone,
// and a shallow cut is called a routine sale, not dressed up as a bargain.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function verdict(deal) {
  const pct = discountPct(deal);
  if (deal.best || pct >= 55) return { tier: "true", label: "True deal", rank: 0 };
  if (pct >= 40) return { tier: "strong", label: "Strong deal", rank: 1 };
  if (pct >= 30) return { tier: "good", label: "Good deal", rank: 2 };
  if (pct >= 20) return { tier: "fair", label: "Fair deal", rank: 3 };
  return { tier: "routine", label: "Routine sale", rank: 4 };
}

export function verdictWhy(deal) {
  const pct = discountPct(deal);
  if (deal.best) {
    return `Best-ever price — the sources call $${fmt(deal.price)} the lowest this product has sold for, ${pct}% under its usual $${fmt(deal.was)}.`;
  }
  if (pct >= 55) {
    return `${pct}% off — more than half price, which clears the bar for a true deal on depth alone.`;
  }
  if (pct >= 40) {
    return `${pct}% off is a strong cut, but no source calls it a record low, so it stays one tier down.`;
  }
  if (pct >= 30) {
    return `${pct}% off is a good saving, though the product has sold near this price before.`;
  }
  if (pct >= 20) {
    return `Only ${pct}% off — a fair cut, worth it if you need the item, not a price to chase.`;
  }
  return `Only ${pct}% off $${fmt(deal.was)} — a routine sale price, not a Black Friday low.`;
}

export function fmt(n) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function money(n) {
  return "$" + fmt(n);
}

// Deals that share a product key: the same product at another store.
export function sameProduct(deals, deal) {
  return deals.filter((d) => d.product === deal.product && d.id !== deal.id);
}
