// function for renderStats():
function renderStats() {
  const totalPoints = entries.reduce((sum, e) => sum + e.points, 0);
  const totalItems = entries.reduce((sum, e) => sum + e.quantity, 0);
  const totalEntries = entries.length;

  document.getElementById("stats").innerHTML = `
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-trophy fs-3 mb-2 text-primary"></i>
            <div class="fs-3 fw-bold text-primary">${totalPoints}</div>
            <div class="text-muted small">Eco Points Earned</div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-bullseye fs-3 mb-2 text-success"></i>
            <div class="fs-3 fw-bold text-success">${totalItems}</div>
            <div class="text-muted small">Items Recycled</div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-journal-check fs-3 mb-2 text-info"></i>
            <div class="fs-3 fw-bold text-info">${totalEntries}</div>
            <div class="text-muted small">Total Entries</div>
          </div>
        </div>
      </div>
    `;
}

//Run logic only after DOM content is ready
document.addEventListener("DOMContentLoaded", () => {
  renderAll();

  const entryForm = document.getElementById("entryForm");
  const categorySelect = document.getElementById("category");
  const itemInput = document.getElementById("item");
  const quantityInput = document.getElementById("quantity");
  const searchInput = document.getElementById("search");
  const sortSelect = document.getElementById("sort");
  const addBtn = document.getElementById("addBtn");

  // ✅ Form submission
  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const category = categorySelect.value;
    const item = itemInput.value.trim();
    const quantity = parseInt(quantityInput.value);
    const selectedCategory = categories.find((c) => c.value === category);

    if (!category || !item || quantity < 1) {
      alert("Please fill out all fields correctly!");
      return;
    }

    const newEntry = {
      id: editingId || Date.now(),
      category,
      item,
      quantity,
      points: selectedCategory.points * quantity,
      date: new Date().toISOString(),
    };

    if (editingId) {
      entries = entries.map((e) => (e.id === editingId ? newEntry : e));
      editingId = null;
    } else {
      entries.push(newEntry);
    }

    saveEntries();
    entryForm.reset();
    renderAll();

    // hide modal
    const modalEl = document.getElementById("entryModal");
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    modalInstance.hide();
  });

  //Search and Sort triggers
  searchInput.addEventListener("input", renderAll);
  sortSelect.addEventListener("change", renderAll);

  //Add Entry Button
  addBtn.addEventListener("click", () => {
    editingId = null;
    entryForm.reset();
    document.querySelector("#entryModal .modal-title").textContent =
      "Add Recycling Entry";
  });
});

//Handle Edit
function handleEdit(id) {
  const entry = entries.find((e) => e.id == id);
  if (!entry) return;
  editingId = entry.id;

  document.querySelector("#entryModal .modal-title").textContent = "Edit Entry";
  document.getElementById("category").value = entry.category;
  document.getElementById("item").value = entry.item;
  document.getElementById("quantity").value = entry.quantity;

  const modalEl = document.getElementById("entryModal");
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

//Handle Delete
function handleDelete(id) {
  if (!confirm("Are you sure you want to delete this entry?")) return;
  entries = entries.filter((e) => e.id != id);
  saveEntries();
  renderAll();
}

//navigation bootstrap pill style
const currentPagePath = window.location.pathname;
const navLinks = document.querySelectorAll("#active_pill .nav-link");

navLinks.forEach((link) => {
  // Check if the link's href matches the current page's path
  if (link.href.includes(currentPagePath)) {
    link.classList.add("active");
  }
});

//tracker
const categories = [
  {
    value: "plastic",
    label: "Plastic",
    color: "hsl(200, 89%, 47%)",
    icon: "🔵",
    points: 2,
  },
  {
    value: "organic",
    label: "Organic",
    color: "hsl(84, 61%, 51%)",
    icon: "🟢",
    points: 1,
  },
  {
    value: "ewaste",
    label: "E-waste",
    color: "hsl(45, 93%, 47%)",
    icon: "🟡",
    points: 5,
  },
  {
    value: "paper",
    label: "Paper",
    color: "hsl(39, 92%, 56%)",
    icon: "🟠",
    points: 1,
  },
  {
    value: "glass",
    label: "Glass",
    color: "hsl(186, 100%, 37%)",
    icon: "⚪",
    points: 3,
  },
];

let entries = JSON.parse(localStorage.getItem("recyclingEntries")) || [];
let editingId = null;
let pieChart = null;
let barChart = null;

const modal = new bootstrap.Modal(document.getElementById("entryModal"));
const modalTitle = document.querySelector("#entryModal .modal-title");
const submitBtn = document.querySelector('#entryForm button[type="submit"]');
const categorySelect = document.getElementById("category");
const itemInput = document.getElementById("item");
const quantityInput = document.getElementById("quantity");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const addBtn = document.getElementById("addBtn");
const toastContainer = document.querySelector(".toast-container");

// Populate category options
categories.forEach((cat) => {
  const option = document.createElement("option");
  option.value = cat.value;
  option.textContent = `${cat.icon} ${cat.label}`;
  categorySelect.appendChild(option);
});

function saveEntries() {
  localStorage.setItem("recyclingEntries", JSON.stringify(entries));
}

//show toast for the crud operation
function showToast(title, description, variant = "success", duration = 3000) {
  const toastEl = document.createElement("div");
  toastEl.classList.add("toast", "align-items-center", "border-0");
  let bgClass = "bg-primary";
  if (variant === "destructive") {
    bgClass = "bg-danger text-white";
  } else if (variant === "success") {
    bgClass = "bg-success text-white";
  }
  toastEl.classList.add(...bgClass.split(" "));
  toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">
          <strong>${title}</strong><br>${description}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
  toastContainer.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: duration });
  toast.show();
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
}

//get record based on filterd/search
function getFilteredEntries() {
  const searchTerm = searchInput.value.toLowerCase();
  const sortBy = sortSelect.value;
  return entries
    .filter(
      (entry) =>
        entry.item.toLowerCase().includes(searchTerm) ||
        entry.category.toLowerCase().includes(searchTerm)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "category":
          return a.category.localeCompare(b.category);
        case "quantity":
          return b.quantity - a.quantity;
        case "points":
          return b.points - a.points;
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });
}

//to get total by category
function getCategoryTotals() {
  return categories.map((cat) => {
    const catEntries = entries.filter((e) => e.category === cat.value);
    const total = catEntries.reduce((sum, e) => sum + e.quantity, 0);
    return { category: cat.label, total, color: cat.color, icon: cat.icon };
  });
}

//to render user stats
function renderStats() {
  const totalPoints = entries.reduce((sum, e) => sum + e.points, 0);
  const totalItems = entries.reduce((sum, e) => sum + e.quantity, 0);
  const totalEntries = entries.length;

  document.getElementById("stats").innerHTML = `
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-trophy fs-3 mb-2 text-success"></i>
            <div class="fs-3 fw-bold text-primary">${totalPoints}</div>
            <div class="text-muted small">Eco Points Earned</div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-bullseye fs-3 mb-2 text-success"></i>
            <div class="fs-3 fw-bold text-success">${totalItems}</div>
            <div class="text-muted small">Items Recycled</div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-center shadow-sm border-0">
          <div class="card-body">
            <i class="bi bi-journal-check fs-3 mb-2 text-info"></i>
            <div class="fs-3 fw-bold text-info">${totalEntries}</div>
            <div class="text-muted small">Total Entries</div>
          </div>
        </div>
      </div>
    `;
}

//to render chart
function renderCharts() {
  const chartsDiv = document.getElementById("charts");
  chartsDiv.innerHTML = "";
  if (entries.length === 0) return;
  const categoryTotals = getCategoryTotals();
  const pieData = {
    labels: categoryTotals.filter((c) => c.total > 0).map((c) => c.category),
    datasets: [
      {
        data: categoryTotals.filter((c) => c.total > 0).map((c) => c.total),
        backgroundColor: categoryTotals
          .filter((c) => c.total > 0)
          .map((c) => c.color),
        borderWidth: 0,
      },
    ],
  };
  const barData = {
    labels: categoryTotals.map((c) => c.category),
    datasets: [
      {
        label: "Items Recycled",
        data: categoryTotals.map((c) => c.total),
        backgroundColor: categoryTotals.map((c) => c.color + "80"),
        borderColor: categoryTotals.map((c) => c.color),
        borderWidth: 2,
      },
    ],
  };
  chartsDiv.innerHTML = `
          <div class="col-lg-6">
            <div class="card">
              <div class="card-header"><h5 class="card-title">Recycling Distribution</h5></div>
              <div class="card-body"><canvas id="pieChart" height="256"></canvas></div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="card">
              <div class="card-header"><h5 class="card-title">Items by Category</h5></div>
              <div class="card-body"><canvas id="barChart" height="256"></canvas></div>
            </div>
          </div>
        `;
  if (pieChart) pieChart.destroy();
  if (barChart) barChart.destroy();
  pieChart = new Chart(document.getElementById("pieChart").getContext("2d"), {
    type: "pie",
    data: pieData,
    options: { maintainAspectRatio: false },
  });
  barChart = new Chart(document.getElementById("barChart").getContext("2d"), {
    type: "bar",
    data: barData,
    options: { maintainAspectRatio: false },
  });
}

//render progress
function renderProgress() {
  const progressDiv = document.getElementById("progress");
  const categoryTotals = getCategoryTotals().filter((c) => c.total > 0);
  if (categoryTotals.length === 0) {
    progressDiv.innerHTML = "";
    return;
  }
  let html = `
      <div class="card">
        <div class="card-header"><h5 class="card-title">Category Progress</h5></div>
        <div class="card-body"><div class="d-grid gap-3">
    `;
  categoryTotals.forEach((category) => {
    const value = Math.min((category.total / 20) * 100, 100);
    const badge =
      category.total >= 10
        ? `<div class="mt-1"><span class="badge bg-primary-subtle text-primary">🏆 Recycler Badge</span></div>`
        : "";
    html += `<div>
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span>${category.icon} ${category.category}</span>
                <span class="fw-semibold">${category.total} items</span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar" role="progressbar" style="width: ${value}%; background-color: ${category.color};" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
              ${badge}
            </div>
          `;
  });
  html += `</div></div></div>`;
  progressDiv.innerHTML = html;
}

function renderTable() {
  const logDiv = document.getElementById("log");
  const filtered = getFilteredEntries();
  let content = "";
  if (filtered.length === 0) {
    content = `
        <div class="text-center py-5">
          <i class="bi bi-bullseye fs-1 text-muted mb-3"></i>
          <p class="text-muted">${
            entries.length === 0
              ? "Start logging your recycling efforts!"
              : "No entries match your search."
          }</p>
        </div>
      `;
  } else {
    content = `<div class="table-responsive"><table class="table table-hover"><thead><tr><th>Category</th><th>Item</th><th>Quantity</th><th>Points</th><th>Date</th><th>Actions</th></tr></thead><tbody>`;
    filtered.forEach((entry) => {
      const cat = categories.find((c) => c.value === entry.category);
      const dateStr = new Date(entry.date).toLocaleDateString();
      content += `
          <tr>
            <td><span class="badge border" style="color: ${cat.color}; border-color: ${cat.color};">${cat.icon} ${cat.label}</span></td>
            <td class="fw-medium">${entry.item}</td>
            <td>${entry.quantity}</td>
            <td><span class="badge bg-primary-subtle text-primary">${entry.points} pts</span></td>
            <td>${dateStr}</td>
            <td>
              <div class="btn-group btn-group-sm">
                <button class="btn btn-outline-secondary edit-btn" data-id="${entry.id}"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-outline-danger delete-btn" data-id="${entry.id}"><i class="bi bi-trash"></i></button>
              </div>
            </td>
          </tr>
        `;
    });
    content += `</tbody></table></div>`;
  }
  logDiv.innerHTML = `
      <div class="card-header"><h5 class="card-title">Your Recycling Log</h5></div>
      <div class="card-body p-0">${content}</div>
    `;
  document
    .querySelectorAll(".edit-btn")
    .forEach((btn) =>
      btn.addEventListener("click", () => handleEdit(btn.dataset.id))
    );
  document
    .querySelectorAll(".delete-btn")
    .forEach((btn) =>
      btn.addEventListener("click", () => handleDelete(btn.dataset.id))
    );
}

function renderAll() {
  renderStats();
  renderCharts();
  renderProgress();
  renderTable();
}
