const actionTemplates = [
  {
    value: "recycle-bottles",
    label: "Recycle plastic bottles",
    category: "plastic",
  },
  {
    value: "compost-scraps",
    label: "Compost food scraps",
    category: "organic",
  },
  {
    value: "recycle-paper",
    label: "Recycle paper documents",
    category: "paper",
  },
  { value: "recycle-cans", label: "Recycle aluminum cans", category: "glass" },
  {
    value: "proper-ewaste",
    label: "Properly dispose e-waste",
    category: "ewaste",
  },
  { value: "custom", label: "Create custom pledge", category: "custom" },
];

const categories = [
  { value: "plastic", label: "Plastic", icon: "🔵" },
  { value: "organic", label: "Organic", icon: "🟢" },
  { value: "ewaste", label: "E-waste", icon: "🟡" },
  { value: "paper", label: "Paper", icon: "🟠" },
  { value: "glass", label: "Glass", icon: "⚪" },
];

const frequencies = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

let pledges = JSON.parse(localStorage.getItem("recyclingPledges") || "[]");

document.addEventListener("DOMContentLoaded", () => {
  initForm();
  renderStats();
  renderList();
});

function initForm() {
  const actionSelect = document.getElementById("actionSelect");
  const categorySelect = document.getElementById("categorySelect");
  const frequencySelect = document.getElementById("frequencySelect");

  // populate selects
  actionTemplates.forEach((a) =>
    actionSelect.insertAdjacentHTML(
      "beforeend",
      `<option value="${a.value}">${a.label}</option>`
    )
  );
  categories.forEach((c) =>
    categorySelect.insertAdjacentHTML(
      "beforeend",
      `<option value="${c.value}">${c.icon} ${c.label}</option>`
    )
  );
  frequencies.forEach((f) =>
    frequencySelect.insertAdjacentHTML(
      "beforeend",
      `<option value="${f.value}">${f.label}</option>`
    )
  );

  // toggle custom
  actionSelect.addEventListener("change", (e) => {
    const customGroup = document.getElementById("customDescGroup");
    const selected = actionTemplates.find((a) => a.value === e.target.value);
    if (selected?.value === "custom") {
      customGroup.classList.remove("d-none");
      categorySelect.removeAttribute("disabled");
    } else {
      customGroup.classList.add("d-none");
      categorySelect.value = selected?.category || "";
      categorySelect.setAttribute("disabled", true);
    }
  });

  // submit form
  document.getElementById("pledgeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const action = actionSelect.value;
    const category = categorySelect.value;
    const freq = frequencySelect.value;
    const desc = document.getElementById("description").value.trim();
    const target = parseInt(document.getElementById("targetQty").value) || 5;

    if (!action || !category || !freq) {
      showToast(
        "Incomplete Form",
        "Please fill all required fields.",
        "danger"
      );
      return;
    }

    const label =
      actionTemplates.find((a) => a.value === action)?.label || desc;
    const newPledge = {
      id: Date.now().toString(),
      action: label,
      category,
      frequency: freq,
      description: desc,
      targetQuantity: target,
      currentProgress: 0,
      dateCreated: new Date().toISOString().split("T")[0],
      status: "active",
    };
    pledges.unshift(newPledge);
    savePledges();
    renderAll();
    e.target.reset();
    categorySelect.removeAttribute("disabled");
    document.getElementById("customDescGroup").classList.add("d-none");
    showToast(
      "🌱 Pledge Created!",
      `You've committed to ${label} ${freq}.`,
      "success"
    );
  });
}

function renderStats() {
  const total = pledges.length;
  const active = pledges.filter((p) => p.status === "active").length;
  const completed = pledges.filter((p) => p.status === "completed").length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  document.getElementById("pledgeStats").innerHTML = `
      <div class="col-md-3">
        <div class="card card-gradient shadow-soft text-center p-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users h-6 w-6 mx-auto text-primary mb-2" data-lov-id="src/components/PledgePage.tsx:170:16" data-lov-name="Users" data-component-path="src/components/PledgePage.tsx" data-component-line="170" data-component-file="PledgePage.tsx" data-component-name="Users" data-component-content="%7B%22className%22%3A%22h-6%20w-6%20mx-auto%20text-primary%20mb-2%22%7D"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            <div class="fw-bold fs-4 text-primary">
                ${total}
            </div><small>Total Pledges</small>
        </div></div>
      <div class="col-md-3">
        <div class="card card-gradient shadow-soft text-center p-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-target h-6 w-6 mx-auto text-organic mb-2" data-lov-id="src/components/PledgePage.tsx:178:16" data-lov-name="Target" data-component-path="src/components/PledgePage.tsx" data-component-line="178" data-component-file="PledgePage.tsx" data-component-name="Target" data-component-content="%7B%22className%22%3A%22h-6%20w-6%20mx-auto%20text-organic%20mb-2%22%7D"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
        <div class="fw-bold fs-4 text-success">${active}</div><small>Active</small></div>
      </div>
      <div class="col-md-3">
        <div class="card card-gradient shadow-soft text-center p-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart h-6 w-6 mx-auto text-glass mb-2" data-lov-id="src/components/PledgePage.tsx:186:16" data-lov-name="Heart" data-component-path="src/components/PledgePage.tsx" data-component-line="186" data-component-file="PledgePage.tsx" data-component-name="Heart" data-component-content="%7B%22className%22%3A%22h-6%20w-6%20mx-auto%20text-glass%20mb-2%22%7D"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
            <div class="fw-bold fs-4 text-info">
                ${completed}
            </div><small>Completed</small></div>
        </div>
      <div class="col-md-3">
        <div class="card card-gradient shadow-soft text-center p-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-6 w-6 mx-auto text-ewaste mb-2" data-lov-id="src/components/PledgePage.tsx:194:16" data-lov-name="Calendar" data-component-path="src/components/PledgePage.tsx" data-component-line="194" data-component-file="PledgePage.tsx" data-component-name="Calendar" data-component-content="%7B%22className%22%3A%22h-6%20w-6%20mx-auto%20text-ewaste%20mb-2%22%7D"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
            <div class="fw-bold fs-4 text-warning">
                ${rate}%</div><small>Success Rate</small>
            </div>
        </div>
    `;
}

function renderList() {
  const container = document.getElementById("pledgeList");
  if (pledges.length === 0) {
    container.innerHTML = `<div class="text-center text-muted py-4"><i class="bi bi-bullseye fs-2"></i><p>No pledges yet. Create one!</p></div>`;
    return;
  }
  container.innerHTML = pledges
    .map((p) => {
      const cat = categories.find((c) => c.value === p.category);
      const progress = (p.currentProgress / p.targetQuantity) * 100;
      return `
        <div class="pledge-item border rounded p-3 mb-3 ${
          p.status === "completed" ? "completed" : "active"
        }">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <div class="fw-semibold">${cat?.icon || ""} ${p.action}
                <span class="badge ${
                  p.status === "completed" ? "bg-success" : "bg-secondary"
                } ms-1">${p.status}</span>
              </div>
              <small class="text-muted">${p.frequency} • Target: ${
        p.targetQuantity
      } items</small>
              <div class="progress mt-2" style="height:6px;">
                <div class="progress-bar" style="width:${progress}%"></div>
              </div>
              <small>${p.currentProgress}/${p.targetQuantity}</small>
              ${
                p.status === "active"
                  ? `
                <div class="mt-2">
                  <button class="btn btn-sm btn-outline-success me-1" onclick="updateProgress('${
                    p.id
                  }', ${p.currentProgress + 1})">+1</button>
                  <button class="btn btn-sm btn-outline-secondary" onclick="updateProgress('${
                    p.id
                  }', ${Math.max(0, p.currentProgress - 1)})">-1</button>
                </div>`
                  : ""
              }
            </div>
            <button class="btn btn-sm btn-outline-danger" onclick="deletePledge('${
              p.id
            }')">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>`;
    })
    .join("");
}

function updateProgress(id, newValue) {
  pledges = pledges.map((p) => {
    if (p.id === id) {
      p.currentProgress = Math.min(newValue, p.targetQuantity);
      if (p.currentProgress >= p.targetQuantity && p.status === "active") {
        p.status = "completed";
        showToast(
          "🎉 Pledge Completed!",
          `You completed: ${p.action}`,
          "success"
        );
      }
    }
    return p;
  });
  savePledges();
  renderAll();
}

function deletePledge(id) {
  pledges = pledges.filter((p) => p.id !== id);
  savePledges();
  renderAll();
  showToast("Pledge Removed", "The pledge has been removed.", "warning");
}

function savePledges() {
  localStorage.setItem("recyclingPledges", JSON.stringify(pledges));
}

function renderAll() {
  renderStats();
  renderList();
}

function showToast(title, msg, variant) {
  const id = "t" + Date.now();
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${variant} border-0 show mb-2`;
  toast.id = id;
  toast.innerHTML = `<div class="d-flex"><div class="toast-body"><strong>${title}</strong><br>${msg}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
  document.getElementById("toastContainer").appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 4000 });
  bsToast.show();
  setTimeout(() => toast.remove(), 5000);
}
