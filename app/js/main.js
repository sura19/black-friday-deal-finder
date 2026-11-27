// Boots the site: hash routing (#/ for the board, #/deal/<id> for a deal)
// and the board's controls. Re-rendering is cheap and total, so the page
// never holds stale state — and the screenshots are renders of this code.
// The board also reads its filters from the hash, so a filtered view is a
// link: #/?category=Audio, #/?store=Amazon, #/?min=50, #/?sort=savings,
// #/?true=1, #/?q=AirPods. A board link without a query resets the
// filters, so every link shows exactly the board it names.

import { renderBoard, state } from "./render.js";
import { renderDetail } from "./detail.js";
import { CATEGORIES, STORES } from "./data.js";

const root = document.getElementById("app");
const SORT_KEYS = ["discount", "savings", "priceAsc", "priceDesc", "name"];
const MIN_STEPS = ["0", "30", "40", "50"];

function applyBoardQuery() {
  const query = (location.hash.split("?")[1] || "").trim();
  Object.assign(state, { query: "", category: "All", store: "All", minDiscount: 0, verdictOnly: false, sort: "discount" });
  if (!query) return;
  const params = new URLSearchParams(query);
  const q = params.get("q");
  if (q !== null) state.query = q;
  const category = params.get("category");
  if (category === "All" || CATEGORIES.includes(category)) state.category = category;
  const store = params.get("store");
  if (store === "All" || STORES.includes(store)) state.store = store;
  const min = params.get("min");
  if (min !== null && MIN_STEPS.includes(min)) state.minDiscount = Number(min);
  const sort = params.get("sort");
  if (sort !== null && SORT_KEYS.includes(sort)) state.sort = sort;
  if (params.get("true") === "1") state.verdictOnly = true;
}

function route() {
  const hash = location.hash || "#/";
  const deal = hash.match(/^#\/deal\/([\w-]+)$/);
  if (deal) {
    renderDetail(root, deal[1]);
  } else {
    applyBoardQuery();
    renderBoard(root);
    wireBoard();
  }
  window.scrollTo(0, 0);
}

function wireBoard() {
  const q = document.getElementById("q");
  if (q) {
    q.addEventListener("input", () => {
      state.query = q.value;
      refresh();
      const again = document.getElementById("q");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const group = chip.dataset.group;
      const value = chip.dataset.value;
      if (group === "minDiscount") state.minDiscount = Number(value);
      else state[group] = value;
      refresh();
    });
  });
  const sort = document.getElementById("sort");
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; refresh(); });
  const only = document.getElementById("trueOnly");
  if (only) only.addEventListener("change", () => { state.verdictOnly = only.checked; refresh(); });
  const clear = document.getElementById("clearFilters");
  if (clear) clear.addEventListener("click", () => {
    Object.assign(state, { query: "", category: "All", store: "All", minDiscount: 0, verdictOnly: false, sort: "discount" });
    refresh();
  });
}

function refresh() {
  const pos = window.scrollY;
  renderBoard(root);
  wireBoard();
  window.scrollTo(0, pos);
}

window.addEventListener("hashchange", route);
route();
