function getStatusClass(expiryDateStr) {
  const today = new Date();
  const expiryDate = new Date(expiryDateStr);
  const diffTime = expiryDate.getTime() - today.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  if (diffDays < 0) {
    return "status-expired";
  } else if (diffDays <= 30) {
    return "status-expiring-soon";
  } else {
    return "status-healthy";
  }
}

function createStatusCell(expiryDateStr) {
  const statusClass = getStatusClass(expiryDateStr);

  const container = document.createElement("div");
  container.className = `status-indicator ${statusClass}`;

  const dot = document.createElement("div");
  dot.className = "dot";

  const span = document.createElement("span");
  span.className = "status-text";
  if (statusClass === "status-expired") {
    span.textContent = "Tarihi Geçti";
  } else if (statusClass === "status-expiring-soon") {
    span.textContent = "Son Kullanım Yaklaşıyor";
  } else {
    span.textContent = "Sağlıklı";
  }

  container.appendChild(dot);
  container.appendChild(span);

  return container;
}

// Ürün listeleme fonksiyonunda, örneğin:
function addProductToTable(product) {
  const tbody = document.querySelector("tbody");
  const tr = document.createElement("tr");
  tr.className =
    "group hover:bg-surface-container-lowest transition-colors relative";

  // Ürün adı hücresi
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

  // Durum (renk ve simge ile)
  const tdStatus = document.createElement("td");
  tdStatus.className = "px-4 py-4 rounded-r-xl";
  tdStatus.appendChild(createStatusCell(product.expiryISO));
  tr.appendChild(tdStatus);

  tbody.appendChild(tr);
}
