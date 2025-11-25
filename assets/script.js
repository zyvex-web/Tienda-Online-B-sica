(function () {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const cartToggle = document.getElementById('cartToggle');
  const cartClose = document.getElementById('cartClose');
  const cartPanel = document.getElementById('cartPanel');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const productGrid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const cartCount = document.getElementById('cartCount');
  const sendWhatsapp = document.getElementById('sendWhatsapp');
  const checkoutButton = document.getElementById('checkoutButton');

  const STORAGE_KEY = 'novamarket_cart';

  let filters = {
    search: '',
    category: 'all'
  };

  const state = {
    cart: [],

    init() {
      this.cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      this.renderCart();
      this.renderProducts(PRODUCTS);
      this.populateCategories();
    },

    saveCart() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cart));
    },

    addToCart(product, quantity = 1) {
      const item = this.cart.find((entry) => entry.id === product.id);
      if (item) {
        item.quantity = Math.min(item.quantity + quantity, product.stock);
      } else {
        this.cart.push({ ...product, quantity: Math.min(quantity, product.stock) });
      }
      this.saveCart();
      this.renderCart();
    },

    updateQuantity(id, delta) {
      this.cart = this.cart
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.min(Math.max(item.quantity + delta, 1), item.stock);
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
      this.saveCart();
      this.renderCart();
    },

    removeItem(id) {
      this.cart = this.cart.filter((item) => item.id !== id);
      this.saveCart();
      this.renderCart();
    },

    getTotals() {
      const total = this.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const count = this.cart.reduce((acc, item) => acc + item.quantity, 0);
      return {
        total: total.toFixed(2),
        count
      };
    },

    renderProducts(list) {
      if (!productGrid) return;
      productGrid.innerHTML = '';
      if (!list.length) {
        productGrid.innerHTML = '<p>No se encontraron productos.</p>';
        return;
      }

      list.forEach((product) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-card__body">
            <span class="badge">${product.category}</span>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">S/ ${product.price.toFixed(2)}</div>
            <div class="product-actions">
              <div class="qty-controls" data-id="${product.id}">
                <button type="button" class="qty-minus" aria-label="Disminuir">-</button>
                <span class="qty-value">1</span>
                <button type="button" class="qty-plus" aria-label="Aumentar">+</button>
              </div>
              <button type="button" class="add-cart" data-id="${product.id}">Añadir</button>
            </div>
          </div>
        `;
        productGrid.appendChild(card);
      });
    },

    renderCart() {
      if (!cartItemsContainer) return;
      cartItemsContainer.innerHTML = '';

      if (!this.cart.length) {
        cartItemsContainer.innerHTML = '<p class="empty-state">Tu carrito está vacío.</p>';
      } else {
        this.cart.forEach((item) => {
          const row = document.createElement('div');
          row.className = 'cart-item';
          row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
              <h4>${item.name}</h4>
              <p class="meta">S/ ${item.price.toFixed(2)} &middot; Stock: ${item.stock}</p>
              <div class="cart-item-controls">
                <div class="qty-controls" data-id="${item.id}">
                  <button type="button" class="qty-minus" aria-label="Disminuir">-</button>
                  <span class="qty-value">${item.quantity}</span>
                  <button type="button" class="qty-plus" aria-label="Aumentar">+</button>
                </div>
                <button type="button" class="cart-item-remove" data-id="${item.id}">Eliminar</button>
              </div>
            </div>
          `;
          cartItemsContainer.appendChild(row);
        });
      }

      const { total, count } = this.getTotals();
      if (cartTotal) cartTotal.textContent = total;
      if (cartCount) cartCount.textContent = count;
    },

    populateCategories() {
      if (!categoryFilter) return;
      const categories = Array.from(new Set(PRODUCTS.map((product) => product.category)));
      categories.forEach((category) => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
      });
    }
  };

  function filterProducts() {
    const search = filters.search.toLowerCase();
    const category = filters.category;

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesSearch = product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });

    state.renderProducts(filtered);
  }

  function toggleCart(open) {
    if (!cartPanel || !cartBackdrop) return;
    cartPanel.classList.toggle('open', open);
    cartBackdrop.classList.toggle('show', open);
    cartPanel.setAttribute('aria-hidden', (!open).toString());
    cartBackdrop.setAttribute('aria-hidden', (!open).toString());
  }

  function formatWhatsappMessage() {
    if (!state.cart.length) return '';
    const lines = state.cart.map((item, index) => `${index + 1}. ${item.name} x${item.quantity} - S/ ${(item.price * item.quantity).toFixed(2)}`);
    const total = state.getTotals().total;

    return `Hola NovaMarket!%0AQuiero confirmar mi pedido:%0A%0A${lines.join('%0A')}%0A%0ATotal: S/ ${total}%0AForma de pago: _______%0A
Datos de envío:%0A- Nombre:%0A- Distrito:`;
  }

  function bindEvents() {
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', (!expanded).toString());
        navMenu.classList.toggle('active');
      });

      navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (cartToggle) cartToggle.addEventListener('click', () => toggleCart(true));
    if (cartClose) cartClose.addEventListener('click', () => toggleCart(false));
    if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') toggleCart(false);
    });

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        filters.search = event.target.value;
        filterProducts();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener('change', (event) => {
        filters.category = event.target.value;
        filterProducts();
      });
    }

    if (productGrid) {
      productGrid.addEventListener('click', (event) => {
        const addButton = event.target.closest('.add-cart');
        const qtyButton = event.target.closest('.qty-controls button');

        if (addButton) {
          const product = PRODUCTS.find((item) => item.id === addButton.dataset.id);
          if (!product) return;
          const qty = parseInt(addButton.parentElement.querySelector('.qty-value').textContent, 10) || 1;
          state.addToCart(product, qty);
          toggleCart(true);
        }

        if (qtyButton) {
          const controls = qtyButton.closest('.qty-controls');
          const valueElement = controls.querySelector('.qty-value');
          let current = parseInt(valueElement.textContent, 10) || 1;
          if (qtyButton.classList.contains('qty-minus')) {
            current = Math.max(current - 1, 1);
          } else {
            current = Math.min(current + 1, 20);
          }
          valueElement.textContent = current;
        }
      });
    }

    if (cartItemsContainer) {
      cartItemsContainer.addEventListener('click', (event) => {
        const minus = event.target.closest('.qty-minus');
        const plus = event.target.closest('.qty-plus');
        const remove = event.target.closest('.cart-item-remove');

        if (minus) {
          const id = minus.closest('.qty-controls').dataset.id;
          state.updateQuantity(id, -1);
        }
        if (plus) {
          const id = plus.closest('.qty-controls').dataset.id;
          state.updateQuantity(id, 1);
        }
        if (remove) {
          state.removeItem(remove.dataset.id);
        }
      });
    }

    const handleCheckout = () => {
      if (!state.cart.length) {
        alert('Tu carrito está vacío. Agrega productos para continuar.');
        return;
      }
      toggleCart(true);
    };

    if (checkoutButton) checkoutButton.addEventListener('click', handleCheckout);

    if (sendWhatsapp) {
      sendWhatsapp.addEventListener('click', () => {
        if (!state.cart.length) {
          alert('Agrega productos al carrito antes de enviar.');
          return;
        }
        const message = formatWhatsappMessage();
        const phone = '51987611223';
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (typeof PRODUCTS === 'undefined') {
      console.error('No hay datos de productos. Verifica products.js');
      return;
    }
    state.init();
    bindEvents();
  });
})();
