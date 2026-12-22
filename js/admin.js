/* =========================================
   TOYHUB ADMIN DASHBOARD CONTROLLER
   ========================================= */

const ADMIN_SESSION_KEY = 'toyhub_admin_logged_in';
const ADMIN_DEMO_USER = 'admin';
const ADMIN_DEMO_PASS = 'toyhub123';

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
  } catch (error) {
    console.error('Gagal membaca pesanan:', error);
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

function formatPhoneForWA(phone) {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

function generateCategoryPlaceholder(categoryName) {
  const found = TOYHUB_CATEGORIES.find((cat) => cat.name === categoryName);
  const emoji = found ? found.icon : '🧩';
  const bg = found ? found.bg : '#E0F2FE';
  return createToyThumbnail(bg, '#38BDF8', emoji, 'SNI • Edukasi');
}

function initAdminDashboard() {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  if (!loginSection || !dashboardSection) return;

  const loginForm = document.getElementById('adminLoginForm');
  const loginAlert = document.getElementById('adminLoginAlert');
  const logoutBtn = document.getElementById('adminLogoutBtn');

  const statTotalProducts = document.getElementById('statTotalProducts');
  const statTotalStock = document.getElementById('statTotalStock');
  const statTotalOrders = document.getElementById('statTotalOrders');
  const statTotalRevenue = document.getElementById('statTotalRevenue');

  const productForm = document.getElementById('adminProductForm');
  const formHeading = document.getElementById('productFormHeading');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const resetCatalogBtn = document.getElementById('resetCatalogBtn');
  const productsTableBody = document.getElementById('adminProductsTableBody');
  const categorySelect = document.getElementById('prodCategory');
  const ordersContainer = document.getElementById('adminOrdersContainer');

  TOYHUB_CATEGORIES.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat.name;
    opt.textContent = `${cat.icon} ${cat.name}`;
    categorySelect.appendChild(opt);
  });

  function checkAuthView() {
    const isLoggedIn = sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    loginSection.classList.toggle('hidden', isLoggedIn);
    dashboardSection.classList.toggle('hidden', !isLoggedIn);

    if (isLoggedIn) {
      refreshAllAdminViews();
    }
  }

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const user = document.getElementById('adminUsername').value.trim();
    const pass = document.getElementById('adminPassword').value.trim();

    if (user === ADMIN_DEMO_USER && pass === ADMIN_DEMO_PASS) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      loginAlert.className = 'form-alert';
      loginForm.reset();
      showToast('Berhasil masuk ke Dashboard Admin ToyHub!');
      checkAuthView();
    } else {
      loginAlert.className = 'form-alert error';
      loginAlert.textContent = 'Username atau password salah. Gunakan: admin / toyhub123';
    }
  });

  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    showToast('Anda telah keluar dari Dashboard Admin.');
    checkAuthView();
  });

  const tabButtons = document.querySelectorAll('.admin-tab-btn');
  const tabPanels = document.querySelectorAll('.admin-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  function renderStats() {
    const orders = getOrders();
    const totalStock = PRODUCTS.reduce((sum, item) => sum + Number(item.stock), 0);
    const totalRevenue = orders
      .filter((order) => order.status !== 'Dibatalkan')
      .reduce((sum, order) => sum + Number(order.grandTotal || 0), 0);

    statTotalProducts.textContent = PRODUCTS.length;
    statTotalStock.textContent = `${totalStock} pcs`;
    statTotalOrders.textContent = orders.length;
    statTotalRevenue.textContent = formatRupiah(totalRevenue);
  }

  function renderProductsTable() {
    if (PRODUCTS.length === 0) {
      productsTableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; padding: 28px; color: var(--text-muted);">
            Belum ada produk. Tambahkan mainan edukasi baru melalui formulir di samping.
          </td>
        </tr>
      `;
      return;
    }

    productsTableBody.innerHTML = PRODUCTS.map((product) => {
      const badgeClass = getConditionBadgeClass(product.condition);
      return `
        <tr>
          <td>
            <div class="table-product-cell">
              <img
                src="${product.image}"
                alt="${escapeHTML(product.name)}"
                class="table-thumb"
                onerror="this.onerror=null; this.src=FALLBACK_TOY_IMAGE;"
              />
              <div>
                <strong>${escapeHTML(product.name)}</strong>
                <div style="font-size: 0.78rem; color: var(--text-muted);">
                  ${escapeHTML(product.category)}
                </div>
              </div>
            </div>
          </td>
          <td><strong>${formatRupiah(product.price)}</strong></td>
          <td>
            <span class="condition-badge detail-badge-inline ${badgeClass}">
              ${escapeHTML(product.condition)}
            </span>
          </td>
          <td>${product.stock} pcs</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn-xs btn-edit btn-edit-product" data-id="${product.id}">
                Edit
              </button>
              <button type="button" class="btn-xs btn-delete btn-delete-product" data-id="${product.id}">
                Hapus
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function resetProductForm() {
    productForm.reset();
    document.getElementById('prodId').value = '';
    formHeading.textContent = 'Tambah Produk Baru';
    cancelEditBtn.classList.add('hidden');
  }

  productForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const editId = document.getElementById('prodId').value;
    const name = document.getElementById('prodName').value.trim();
    const category = document.getElementById('prodCategory').value;
    const price = Number(document.getElementById('prodPrice').value);
    const condition = document.getElementById('prodCondition').value;
    const stock = Number(document.getElementById('prodStock').value);
    const imageInput = document.getElementById('prodImage').value.trim();
    const description = document.getElementById('prodDescription').value.trim();
    const featured = document.getElementById('prodFeatured').checked;
    const isNew = document.getElementById('prodIsNew').checked;

    const image = imageInput || generateCategoryPlaceholder(category);

    if (editId) {
      const updated = PRODUCTS.map((item) =>
        item.id === Number(editId)
          ? { ...item, name, category, price, condition, stock, image, description, featured, isNew }
          : item
      );
      saveProducts(updated);
      showToast(`Produk "${name}" berhasil diperbarui!`);
    } else {
      const nextId = PRODUCTS.length > 0 ? Math.max(...PRODUCTS.map((p) => p.id)) + 1 : 1;
      const newProduct = {
        id: nextId,
        name,
        category,
        price,
        condition,
        stock,
        image,
        description,
        featured,
        isNew
      };
      saveProducts([newProduct, ...PRODUCTS]);
      showToast(`Produk "${name}" ditambahkan ke katalog!`);
    }

    resetProductForm();
    refreshAllAdminViews();
  });

  cancelEditBtn.addEventListener('click', resetProductForm);

  resetCatalogBtn.addEventListener('click', () => {
    resetDefaultProducts();
    resetProductForm();
    refreshAllAdminViews();
    showToast('Katalog mainan edukasi dikembalikan ke data awal (60 produk).');
  });

  productsTableBody.addEventListener('click', (event) => {
    const editBtn = event.target.closest('.btn-edit-product');
    const deleteBtn = event.target.closest('.btn-delete-product');

    if (editBtn) {
      const id = Number(editBtn.dataset.id);
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;

      document.getElementById('prodId').value = product.id;
      document.getElementById('prodName').value = product.name;
      document.getElementById('prodCategory').value = product.category;
      document.getElementById('prodPrice').value = product.price;
      document.getElementById('prodCondition').value = product.condition;
      document.getElementById('prodStock').value = product.stock;
      document.getElementById('prodImage').value = product.image.startsWith('data:image/svg')
        ? ''
        : product.image;
      document.getElementById('prodDescription').value = product.description;
      document.getElementById('prodFeatured').checked = Boolean(product.featured);
      document.getElementById('prodIsNew').checked = Boolean(product.isNew);

      formHeading.textContent = `Edit Produk #${product.id}`;
      cancelEditBtn.classList.remove('hidden');
      productForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (deleteBtn) {
      const id = Number(deleteBtn.dataset.id);
      const target = PRODUCTS.find((p) => p.id === id);
      const updated = PRODUCTS.filter((p) => p.id !== id);
      saveProducts(updated);
      showToast(`Produk "${target ? target.name : id}" telah dihapus.`);
      refreshAllAdminViews();
    }
  });

  function renderOrdersList() {
    const orders = getOrders();

    if (orders.length === 0) {
      ordersContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <h3>Belum Ada Pesanan Masuk</h3>
          <p>Pesanan yang dibuat pelanggan di halaman Shopping Cart akan otomatis tercatat di sini.</p>
          <a href="shop.html" class="btn btn-outline">Coba Simulasi Belanja</a>
        </div>
      `;
      return;
    }

    const statusOptions = [
      'Menunggu Konfirmasi',
      'Diproses',
      'Dikirim',
      'Selesai',
      'Dibatalkan'
    ];

    ordersContainer.innerHTML = orders
      .map((order) => {
        const itemsList = (order.items || [])
          .map(
            (item) =>
              `<li>${escapeHTML(item.name)} (Usia ${escapeHTML(item.condition)}) × ${item.quantity} — ${formatRupiah(item.price * item.quantity)}</li>`
          )
          .join('');

        const waBuyerPhone = formatPhoneForWA(order.buyerPhone);
        const waReplyText = encodeURIComponent(
          `Halo Kak ${order.buyerName}, update untuk pesanan ToyHub #${order.orderCode}: saat ini status pesanan adalah "${order.status}". Terima kasih!`
        );

        const optionsHTML = statusOptions
          .map(
            (st) =>
              `<option value="${st}" ${order.status === st ? 'selected' : ''}>${st}</option>`
          )
          .join('');

        return `
          <article class="order-card" data-code="${escapeHTML(order.orderCode)}">
            <div class="order-card-top">
              <div>
                <strong>#${escapeHTML(order.orderCode)}</strong>
                <span style="color: var(--text-muted); font-size: 0.85rem; margin-left: 8px;">
                  ${escapeHTML(order.createdAt || '')}
                </span>
              </div>
              <strong style="color: var(--coral-orange); font-size: 1.05rem;">
                ${formatRupiah(order.grandTotal)}
              </strong>
            </div>

            <p style="font-size: 0.92rem;">
              <strong>Pembeli:</strong> ${escapeHTML(order.buyerName)} (${escapeHTML(order.buyerPhone)})<br />
              <strong>Alamat:</strong> ${escapeHTML(order.buyerAddress)}<br />
              <strong>Pembayaran:</strong> ${escapeHTML(order.paymentMethod)}
            </p>

            <ul class="order-items-list">${itemsList}</ul>

            <div class="order-card-bottom">
              <div style="display:flex; align-items:center; gap:8px;">
                <label style="font-size:0.84rem; font-weight:700;">Status:</label>
                <select class="form-select order-status-select" data-code="${escapeHTML(order.orderCode)}" style="width:auto; padding:6px 12px;">
                  ${optionsHTML}
                </select>
              </div>

              <div class="table-actions">
                <a
                  href="https://wa.me/${waBuyerPhone}?text=${waReplyText}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-xs btn-whatsapp"
                >
                  💬 Hubungi Pembeli
                </a>
                <button
                  type="button"
                  class="btn-xs btn-delete btn-delete-order"
                  data-code="${escapeHTML(order.orderCode)}"
                >
                  Hapus
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  ordersContainer.addEventListener('change', (event) => {
    const select = event.target.closest('.order-status-select');
    if (!select) return;

    const code = select.dataset.code;
    const newStatus = select.value;
    const orders = getOrders().map((order) =>
      order.orderCode === code ? { ...order, status: newStatus } : order
    );
    saveOrders(orders);
    renderStats();
    showToast(`Status pesanan #${code} diubah menjadi "${newStatus}".`);
  });

  ordersContainer.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.btn-delete-order');
    if (!deleteBtn) return;

    const code = deleteBtn.dataset.code;
    const updatedOrders = getOrders().filter((order) => order.orderCode !== code);
    saveOrders(updatedOrders);
    refreshAllAdminViews();
    showToast(`Pesanan #${code} telah dihapus.`);
  });

  function refreshAllAdminViews() {
    renderStats();
    renderProductsTable();
    renderOrdersList();
  }

  checkAuthView();
}

document.addEventListener('DOMContentLoaded', initAdminDashboard);