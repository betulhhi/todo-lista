const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const countText = document.getElementById("countText");
const clearBtn = document.getElementById("clearBtn");

function formatTime(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

function updateUI() {
  const count = list.children.length;
  emptyState.style.display = count === 0 ? "block" : "none";
  countText.textContent = `${count} händelse${count === 1 ? "" : "r"}`;

  clearBtn.disabled = count === 0;
  clearBtn.style.opacity = count === 0 ? 0.5 : 1;
  clearBtn.style.cursor = count === 0 ? "not-allowed" : "pointer";
}

function addItem(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const li = document.createElement("li");
  li.className = "item";

  const left = document.createElement("div");
  left.className = "text";

  const title = document.createElement("div");
  title.className = "title";
  title.textContent = trimmed;

  const time = document.createElement("div");
  time.className = "time";
  time.textContent = `Tillagd: ${formatTime(new Date())}`;

  left.appendChild(title);
  left.appendChild(time);

  const delBtn = document.createElement("button");
  delBtn.className = "delete";
  delBtn.type = "button";
  delBtn.textContent = "Ta bort";
  delBtn.setAttribute("aria-label", `Ta bort: ${trimmed}`);
  delBtn.dataset.action = "delete";

  li.appendChild(left);
  li.appendChild(delBtn);

  list.appendChild(li);

  input.value = "";
  input.focus();
  updateUI();
}

addBtn.addEventListener("click", () => addItem(input.value));

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addItem(input.value);
});

list.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.action === "delete") {
    const item = btn.closest("li");
    if (item) item.remove();
    updateUI();
  }
});

clearBtn.addEventListener("click", () => {
  list.innerHTML = "";
  updateUI();
  input.focus();
});

updateUI();
input.focus();
