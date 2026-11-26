// RumahAnggaran — app shell: hash router, household state, persistence and
// every control's behaviour. Views only render; this file makes them work.
import { TRANSACTIONS, BILLS, GOALS } from "./data.js";
import {
  renderDashboard,
  renderTransactions,
  renderBudgets,
  renderBills,
  renderGoals,
  renderReports,
} from "./views.js";

const STORAGE_KEY = "rumahanggaran-v1";
const PAGES = [
  { route: "", label: "Dasbor", render: renderDashboard },
  { route: "transaksi", label: "Transaksi", render: renderTransactions },
  { route: "anggaran", label: "Anggaran", render: renderBudgets },
  { route: "tagihan", label: "Tagihan", render: renderBills },
  { route: "tujuan", label: "Tujuan", render: renderGoals },
  { route: "laporan", label: "Laporan", render: renderReports },
];

function defaultState() {
  return {
    transactions: JSON.parse(JSON.stringify(TRANSACTIONS)),
    bills: JSON.parse(JSON.stringify(BILLS)),
    goals: JSON.parse(JSON.stringify(GOALS)),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.transactions)) return defaultState();
    return saved;
  } catch (e) {
    return defaultState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Private mode or full storage: the site still works for this visit.
  }
}

let state = loadState();
let filters = { q: "", category: "Semua", type: "Semua" };

const view = document.getElementById("view");
const nav = document.getElementById("nav");

function currentRoute() {
  const hash = window.location.hash || "#/";
  const route = hash.replace(/^#\/?/, "").split("?")[0];
  return PAGES.some((p) => p.route === route) ? route : "";
}

function renderNav(route) {
  nav.innerHTML = PAGES.map((p) => {
    const href = "#/" + p.route;
    const active = p.route === route ? " aria-current=\"page\"" : "";
    const cls = p.route === route ? " class=\"active\"" : "";
    return "<a href=\"" + href + "\"" + cls + active + ">" + p.label + "</a>";
  }).join("");
}

function render() {
  const route = currentRoute();
  renderNav(route);
  const page = PAGES.find((p) => p.route === route) || PAGES[0];
  view.innerHTML = page.render(state, filters);
  const note = document.getElementById("add-tx-note");
  if (note && window.__txNote) {
    note.textContent = window.__txNote;
    window.__txNote = "";
  }
}

function rerender() {
  saveState(state);
  render();
}

function nextTxId() {
  return "u" + Date.now().toString(36);
}

view.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.id === "add-tx") {
    const data = new FormData(form);
    const amount = Number(data.get("amount"));
    const desc = String(data.get("desc") || "").trim();
    const date = String(data.get("date") || "2026-11-26");
    if (!desc || !amount || amount <= 0) {
      window.__txNote = "Isi keterangan dan jumlah yang benar dulu.";
      render();
      return;
    }
    state.transactions.push({
      id: nextTxId(),
      date,
      desc,
      category: String(data.get("category")),
      amount,
      type: String(data.get("type")),
    });
    window.__txNote = "Transaksi “" + desc + "” tersimpan. Total di dasbor sudah diperbarui.";
    rerender();
    return;
  }
  if (form.classList.contains("limit-form")) {
    const cat = form.getAttribute("data-limit-cat");
    const data = new FormData(form);
    const limit = Number(data.get("limit"));
    if (Number.isFinite(limit) && limit >= 0) {
      // Budgets live in data.js; the override is kept on the state.
      state.budgetLimits = state.budgetLimits || {};
      state.budgetLimits[cat] = limit;
      window.__budgetNote = cat;
    }
    rerender();
    return;
  }
  if (form.classList.contains("goal-form")) {
    const id = form.getAttribute("data-goal-id");
    const data = new FormData(form);
    const add = Number(data.get("add"));
    const goal = state.goals.find((g) => g.id === id);
    if (goal && Number.isFinite(add) && add > 0) {
      goal.saved += add;
    }
    rerender();
  }
});

view.addEventListener("click", (event) => {
  const del = event.target.closest("[data-del-tx]");
  if (del) {
    const id = del.getAttribute("data-del-tx");
    state.transactions = state.transactions.filter((t) => t.id !== id);
    rerender();
    return;
  }
  const pay = event.target.closest("[data-pay-bill]");
  if (pay) {
    const bill = state.bills.find((b) => b.id === pay.getAttribute("data-pay-bill"));
    if (bill) bill.paid = true;
    rerender();
  }
});

view.addEventListener("input", (event) => {
  if (event.target.id === "f-q") {
    filters.q = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const again = document.getElementById("f-q");
    if (again) {
      again.focus();
      again.setSelectionRange(pos, pos);
    }
  }
});

view.addEventListener("change", (event) => {
  if (event.target.id === "f-cat") {
    filters.category = event.target.value;
    render();
  }
  if (event.target.id === "f-type") {
    filters.type = event.target.value;
    render();
  }
});

document.getElementById("reset-data").addEventListener("click", () => {
  state = defaultState();
  filters = { q: "", category: "Semua", type: "Semua" };
  rerender();
});

window.addEventListener("hashchange", render);
render();
