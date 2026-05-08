let products = [
  {
    name: "Azoxystrobin 250 SC",
    type: "Fungisit",
    packaging: "500cc",
    stock: 1240,
    expiry: "2025-10-24",
  },
  {
    name: "Chlorantraniliprole",
    type: "İnsektisit",
    packaging: "1 Litre",
    stock: 450,
    expiry: "2024-03-12",
  },
  {
    name: "Glyphosate 480 SL",
    type: "Herbisit",
    packaging: "20 Litre",
    stock: 85,
    expiry: "2026-08-15",
  },
  {
    name: "Tebuconazole 25%",
    type: "Fungisit",
    packaging: "250cc",
    stock: 2300,
    expiry: "2027-02-02",
  },
];

const tableBody = document.querySelector("#productTable tbody");
const form = document.getElementById("addProductForm");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");

function getStatus(expiry) {
  const today = new Date();
  const expDate = new Date(expiry);
  const diff = (expDate - today) / (1000 * 3600 * 24);
  if (diff < 0) return "Tarihi Geçmiş";
  else if (diff <= 90) return "Tarihi Yaklaşan";
  else return "Son Kullanım Tarihi Yeterli";
}

function renderTable(items) {
  tableBody.innerHTML = "";
  items.forEach((p) => {
    const tr = document.createElement("tr");
    tr.classList.add(
      "group",
      "hover:bg-surface-container-lowest",
      "transition-colors",
      "relative",
    );
    const status = getStatus(p.expiry);
    let colorClass = "bg-secondary";
    if (status == "Tarihi Geçmiş") colorClass = "bg-error animate-pulse";
    else if (status == "Tarihi Yaklaşan") colorClass = "bg-tertiary-fixed-dim";

    tr.innerHTML = `
            <td class="px-4 py-4 rounded-l-xl"><div class="flex items-center gap-3"><span class="font-semibold text-primary">${p.name}</span></div></td>
            <td class="px-4 py-4">${p.type}</td>
            <td class="px-4 py-4">${p.packaging}</td>
            <td class="px-4 py-4 font-bold">${p.stock}</td>
            <td class="px-4 py-4">${p.expiry}</td>
            <td class="px-4 py-4 rounded-r-xl"><div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full ${colorClass}"></div><span class="text-xs font-semibold">${status}</span></div></td>
        `;
    tableBody.appendChild(tr);
  });
}

function sortProducts() {
  const value = sortSelect.value;
  if (value == "stockAsc") products.sort((a, b) => a.stock - b.stock);
  if (value == "stockDesc") products.sort((a, b) => b.stock - a.stock);
  if (value == "expiryAsc")
    products.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
  if (value == "expiryDesc")
    products.sort((a, b) => new Date(b.expiry) - new Date(a.expiry));
  renderTable(products);
}

function filterProducts() {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter((p) => p.name.toLowerCase().includes(query));
  renderTable(filtered);
}

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const newProduct = {
    name: document.getElementById("productName").value,
    type: document.getElementById("productType").value,
    packaging: document.getElementById("packaging").value,
    stock: parseInt(document.getElementById("quantity").value),
    expiry: document.getElementById("expiryDate").value,
  };
  products.push(newProduct);
  form.reset();
  sortProducts();
});

// Sort & Search
sortSelect.addEventListener("change", sortProducts);
searchInput.addEventListener("input", filterProducts);

// Initial render
sortProducts();
// script.js

document.addEventListener("DOMContentLoaded", function () {
  // ---------------------------
  // Durum hesaplama fonksiyonları
  // ---------------------------
  function getStatusClass(expiryDateStr) {
    const today = new Date();
    const expiryDate = new Date(expiryDateStr);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays < 0) {
      return "status-expired"; // Kırmızı
    } else if (diffDays <= 30) {
      return "status-expiring-soon"; // Turuncu
    } else {
      return "status-healthy"; // Yeşil
    }
  }

  function createStatusCell(expiryDateStr) {
    const statusClass = getStatusClass(expiryDateStr);

    const container = document.createElement("div");
    container.className = `flex items-center gap-2 status-indicator ${statusClass}`;

    const dot = document.createElement("div");
    dot.className = "w-2 h-2 rounded-full";

    if (statusClass === "status-expired") dot.style.backgroundColor = "#ba1a1a";
    if (statusClass === "status-expiring-soon")
      dot.style.backgroundColor = "#f97316"; // Turuncu
    if (statusClass === "status-healthy") dot.style.backgroundColor = "#16a34a"; // Yeşil

    const span = document.createElement("span");
    span.className = "text-xs font-semibold";
    if (statusClass === "status-expired") {
      span.textContent = "Tarihi Geçti";
    } else if (statusClass === "status-expiring-soon") {
      span.textContent = "Son Kullanım Yaklaşıyor";
    } else {
      span.textContent = "Son Kullanım Uygun";
    }

    container.appendChild(dot);
    container.appendChild(span);

    return container;
  }

  // ---------------------------
  // Ürün tabloya ekleme
  // ---------------------------
  function addProductToTable(product) {
    const tbody = document.querySelector("tbody");
    const tr = document.createElement("tr");
    tr.className =
      "group hover:bg-surface-container-lowest transition-colors relative";

    // Ürün adı
    const tdName = document.createElement("td");
    tdName.className = "px-4 py-4 rounded-l-xl";
    tdName.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-primary-fixed-dim rounded-lg flex items-center justify-center">
          <span class="material-symbols-outlined text-primary">${product.icon}</span>
        </div>
        <span class="font-semibold text-primary">${product.name}</span>
      </div>
    `;
    tr.appendChild(tdName);

    // Tip
    const tdType = document.createElement("td");
    tdType.className = "px-4 py-4 text-body-md text-on-surface-variant";
    tdType.textContent = product.type;
    tr.appendChild(tdType);

    // Paket
    const tdPack = document.createElement("td");
    tdPack.className = "px-4 py-4 text-body-md text-on-surface";
    tdPack.textContent = product.packaging;
    tr.appendChild(tdPack);

    // Stok
    const tdStock = document.createElement("td");
    tdStock.className = "px-4 py-4 font-bold text-on-surface";
    tdStock.textContent = product.stock.toLocaleString();
    tr.appendChild(tdStock);

    // Son kullanım tarihi
    const tdExpiry = document.createElement("td");
    tdExpiry.className = "px-4 py-4 text-body-md text-on-surface-variant";
    tdExpiry.textContent = product.expiry;
    tr.appendChild(tdExpiry);

    // Durum
    const tdStatus = document.createElement("td");
    tdStatus.className = "px-4 py-4 rounded-r-xl";
    tdStatus.appendChild(createStatusCell(product.expiryISO));
    tr.appendChild(tdStatus);

    tbody.appendChild(tr);
  }

  // ---------------------------
  // Ürün ekleme formu
  // ---------------------------
  const addProductForm = document.querySelector("form");
  addProductForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector('input[placeholder="Enter name..."]').value;
    const type = this.querySelector("select").value;
    const packaging = this.querySelector('select[name="packaging"]').value;
    const stock = parseInt(this.querySelector('input[type="number"]').value);
    const expiryISO = this.querySelector('input[type="date"]').value;

    const expiryDisplay = new Date(expiryISO).toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    // Simgeyi tipine göre atayabilirsiniz
    let icon = "science";
    if (type === "Fungicide") icon = "opacity";
    if (type === "Insecticide") icon = "eco";
    if (type === "Herbicide") icon = "water_drop";
    if (type === "Nutrient") icon = "spa";

    const newProduct = {
      name,
      type,
      packaging,
      stock,
      expiry: expiryDisplay,
      expiryISO,
      icon,
    };

    addProductToTable(newProduct);
    this.reset();
  });
});
