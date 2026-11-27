// Boots the site: hash routing (#/ for the board, #/deal/<id> for a deal)
// and the board's controls. Re-rendering is cheap and total, so the page
// never holds stale state — and the screenshots are renders of this code.

import { renderBoard, state } from "./render.js";
import { renderDetail } from "./detail.js";

const root = document.getElementById("app");

function route() {
  const hash = location.hash || "#/";
  const deal = hash.match(/^#\/deal\/([\w-]+)$/);
  if (deal) {
    renderDetail(root, deal[1]);
  } else {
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
