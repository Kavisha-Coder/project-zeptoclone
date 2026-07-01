document.addEventListener('DOMContentLoaded', () => {

  // ===================== CART STATE =====================
  let cart = JSON.parse(localStorage.getItem('zeptoCart')) || [];

  // ===================== CHECK LOGGED IN USER =====================
  const savedUser = localStorage.getItem("loggedInUser");

  if (savedUser) {
    const loginText = document.querySelector(".fa-user")
      ?.parentElement?.querySelector("span");

    if (loginText) {
      loginText.textContent = savedUser.split("@")[0];
    }
  }

  function saveCart() {
    localStorage.setItem('zeptoCart', JSON.stringify(cart));
    updateCartBadge();
  }

  function getProductData(btn) {

    const card = btn.closest(".product-card");
    if (!card) return null;

    const img = card.querySelector(".product-image img");
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const priceText = card.querySelector(".price")?.textContent.trim() || "0";
    const price = parseInt(priceText.replace(/[₹,]/g, "")) || 0;
    const image = img ? img.src : "";
    const weight = card.querySelector(".weight")?.textContent.trim() || "";

    const id = name + "|" + weight;

    return {
      id,
      name,
      price,
      image,
      weight
    };
  }

  function addToCart(btn) {

    const data = getProductData(btn);
    if (!data) return;

    let item = cart.find(p => p.id === data.id);

    if (item) {
      item.qty++;
    } else {
      item = {
        ...data,
        qty: 1
      };
      cart.push(item);
    }

    saveCart();
    renderCartDrawer();
    updateAllAddButtons();
  }

  function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    renderCartDrawer();

    updateAllAddButtons();

  }

  function updateQty(id, delta) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.qty += delta;

    if (item.qty <= 0) {

      cart = cart.filter(p => p.id !== id);

    }

    saveCart();

    renderCartDrawer();

    updateAllAddButtons();

  }

  function getTotalCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getTotalPrice() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  // ===================== CART UI =====================
  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const count = getTotalCount();
    if (badge) {
      badge.textContent = count > 99 ? '99+' : count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  function renderCartDrawer() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
      if (totalEl) totalEl.textContent = '₹0';
      return;
    }

    let html = '';
    cart.forEach(item => {
      html += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-weight">${item.weight}</div>
            <div class="cart-item-price">₹${item.price}</div>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
    if (totalEl) totalEl.textContent = '₹' + getTotalPrice();

    container.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const delta = parseInt(e.currentTarget.dataset.delta);
        updateQty(id, delta);
      });
    });
  }
  function updateAllAddButtons() {
    if (document.querySelectorAll(".product-card").length > 0) {
      document.querySelectorAll(".product-card").forEach(card => {

        const addBtn = card.querySelector(".add-btn");
        const qtyBox = card.querySelector(".qty-box");
        const qty = card.querySelector(".qty");

        if (!addBtn || !qtyBox || !qty) return;

        const data = getProductData(addBtn);

        const item = cart.find(p => p.id === data.id);

        if (item) {

          addBtn.style.display = "none";

          qtyBox.classList.add("show");

          qty.textContent = item.qty;

        }

        else {

          addBtn.style.display = "block";

          qtyBox.classList.remove("show");

        }

      });
    }
  }
  function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (!drawer) return;
    const isOpen = drawer.classList.toggle('open');
    if (overlay) overlay.classList.toggle('show', isOpen);
    if (isOpen) {
      renderCartDrawer();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  // ===================== LOGIN MODAL =====================
  function openLogin() {
    const overlay = document.getElementById('loginOverlay');
    if (overlay) {
      overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLogin() {
    const overlay = document.getElementById('loginOverlay');
    if (overlay) {
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  // ===================== LOCATION MODAL =====================
  function openLocation() {
    const overlay = document.getElementById('locationOverlay');
    if (overlay) {
      overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLocation() {
    const overlay = document.getElementById('locationOverlay');
    if (overlay) {
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  function selectLocation(location) {
    const locEl = document.querySelector('.location');
    if (locEl) {
      locEl.childNodes[0].textContent = location;
    }
    closeLocation();
  }

  // ===================== PRODUCT DETAIL PAGE =====================
  if (document.getElementById('productDetailRoot')) {
    renderProductDetail();
  }

  function renderProductDetail() {
    const data = JSON.parse(localStorage.getItem('zeptoProductDetail'));
    if (!data) {
      document.getElementById('productDetailRoot').innerHTML = '<p style="text-align:center;padding:60px;font-size:18px;color:#999;">No product data found. Go back and click a product.</p>';
      return;
    }

    document.title = data.name + ' - Zepto';

    const galleryImages = data.images && data.images.length > 0 ? data.images : [data.image];

    let highlightsHTML = '';
    if (data.highlights && data.highlights.length > 0) {
      data.highlights.forEach(h => {
        highlightsHTML += `<div class="highlight-row"><span class="highlight-label">${h.label}</span><span class="highlight-value">${h.value}</span></div>`;
      });
    }

    let imagesThumbsHTML = '';
    let imagesMainHTML = '';
    galleryImages.forEach((img, i) => {
      const active = i === 0 ? ' active' : '';
      imagesThumbsHTML += `<img src="${img}" class="thumb${active}" data-index="${i}">`;
      imagesMainHTML += `<img src="${img}" class="detail-main-img${active}" data-index="${i}">`;
    });

    document.getElementById('productDetailRoot').innerHTML = `
      <div class="detail-gallery">
        <div class="detail-thumbnails">${imagesThumbsHTML}</div>
        <div class="detail-main-image">${imagesMainHTML}</div>
      </div>
      <div class="detail-info">
        <div class="detail-highlights-box">
          <h2>Highlights</h2>
          ${highlightsHTML}
        </div>
        <div class="detail-price-row">
          <div class="detail-prices">
            <span class="price">${data.priceText}</span>
            ${data.oldPriceText ? `<span class="old-price">${data.oldPriceText}</span>` : ''}
          </div>
          ${data.discount ? `<p class="discount">${data.discount}</p>` : ''}
        </div>
        <button class="detail-add-btn" id="detailAddBtn">Add To Cart</button>
        ${data.description ? `<div class="detail-description"><h3>About Product</h3><p>${data.description}</p></div>` : ''}
      </div>
    `;

    // Thumbnail click
    document.querySelectorAll('.thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const idx = thumb.dataset.index;
        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.detail-main-img').forEach(m => m.classList.remove('active'));
        document.querySelector(`.thumb[data-index="${idx}"]`).classList.add('active');
        document.querySelector(`.detail-main-img[data-index="${idx}"]`).classList.add('active');
      });
    });

    // Add to cart button on detail page
    document.getElementById('detailAddBtn').addEventListener('click', () => {
      const id = data.name + '|' + (data.weight || '');
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          id: id,
          name: data.name,
          price: data.price,
          image: data.image,
          weight: data.weight || '',
          qty: 1
        });
      }
      saveCart();
      renderCartDrawer();
      const btn = document.getElementById('detailAddBtn');
      btn.textContent = 'Added to Cart ✓';
      btn.style.background = '#1fa64b';
      setTimeout(() => {
        const current = cart.find(c => c.id === id);
        btn.textContent = current ? `Add To Cart (Qty: ${current.qty})` : 'Add To Cart';
        btn.style.background = '#ff2d6f';
      }, 1500);
    });
  }

  // ===================== SEARCH =====================
  function initSearch() {
  const searchInput = document.querySelector('.search-container input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    document.querySelectorAll('.product-section').forEach(section => {
      let anyVisible = false;
      section.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('h3')?.textContent?.toLowerCase() || '';
        const match = query === '' || name.includes(query);
        card.style.display = match ? '' : 'none';
        if (match) anyVisible = true;
      });
      section.style.display = anyVisible || query === '' ? '' : 'none';
    });
  });
}

  // ===================== CATEGORY NAV =====================
  function initCategoryNav() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        const text = item.querySelector('span')?.textContent?.toLowerCase() || '';
        const target = Array.from(document.querySelectorAll('.product-section')).find(section => {
          const heading = section.querySelector('.section-header h2');
          return heading && heading.textContent.toLowerCase().includes(text);
        });
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ===================== SCROLL ARROWS =====================
  function initScrollArrows() {
    document.querySelectorAll('.product-container, .category-wrapper').forEach(container => {
      const wrapper = container.parentElement;
      if (wrapper.querySelector('.scroll-arrow')) return;

      const leftBtn = document.createElement('button');
      leftBtn.className = 'scroll-arrow scroll-left';
      leftBtn.innerHTML = '‹';
      const rightBtn = document.createElement('button');
      rightBtn.className = 'scroll-arrow scroll-right';
      rightBtn.innerHTML = '›';

      wrapper.style.position = 'relative';
      wrapper.insertBefore(leftBtn, container);
      wrapper.appendChild(rightBtn);

      leftBtn.addEventListener('click', () => {
        container.scrollBy({ left: -300, behavior: 'smooth' });
      });
      rightBtn.addEventListener('click', () => {
        container.scrollBy({ left: 300, behavior: 'smooth' });
      });
    });
  }

  // ===================== INIT =====================
  // Cart badge
  document.querySelectorAll('.icon-item').forEach(item => {
    const icon = item.querySelector('i');
    if (icon && icon.classList.contains('fa-cart-shopping')) {
      item.style.position = 'relative';
      const badge = document.createElement('span');
      badge.className = 'cart-badge';
      badge.id = 'cartBadge';
      badge.style.display = 'none';
      item.appendChild(badge);
    }
  });

// Cart icon click
document.querySelectorAll('.icon-item').forEach(item => {
  const icon = item.querySelector('i');
  if (icon && icon.classList.contains('fa-cart-shopping')) {
    item.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggleCart(); });
  }
  if (icon && icon.classList.contains('fa-user')) {
    item.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openLogin(); });
  }
});

// Location click
document.querySelector('.location')?.addEventListener('click', openLocation);

// ===================== ADD BUTTONS =====================

// ===================== ADD BUTTONS =====================

document.querySelectorAll(".product-card").forEach(card => {

  const addBtn = card.querySelector(".add-btn");
  if (!addBtn) return;

  const plusBtn = card.querySelector(".plus-btn");
  const minusBtn = card.querySelector(".minus-btn");

  addBtn.addEventListener("click", (e) => {
    alert("ADD clicked");
    e.preventDefault();
    e.stopPropagation();
    addToCart(addBtn);
  });

  if (plusBtn) {
    plusBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const data = getProductData(addBtn);
      updateQty(data.id, 1);
    });
  }

  if (minusBtn) {
    minusBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const data = getProductData(addBtn);
      updateQty(data.id, -1);
    });
  }

});

// Cart close
document.getElementById('cartOverlay')?.addEventListener('click', toggleCart);
document.getElementById('cartClose')?.addEventListener('click', toggleCart);

// Login close
document.getElementById('loginClose')?.addEventListener('click', closeLogin);
document.getElementById('loginOverlay')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeLogin();
});

// Location close
document.getElementById('locationClose')?.addEventListener('click', closeLocation);
document.getElementById('locationOverlay')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeLocation();
});
document.querySelectorAll('.location-option').forEach(opt => {
  opt.addEventListener('click', () => selectLocation(opt.dataset.location));
});

// Init features
updateCartBadge();
updateAllAddButtons();
// initSearch();
initCategoryNav();
initScrollArrows();

// ===================== PRODUCT CARD CLICK =====================
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('.add-btn')) return;
    const img = card.querySelector('.product-image img');
    const name = card.querySelector('h3')?.textContent?.trim() || '';
    const priceText = card.querySelector('.price')?.textContent?.trim() || '';
    const price = parseInt(priceText.replace(/[₹,]/g, '')) || 0;
    const oldPriceText = card.querySelector('.old-price')?.textContent?.trim() || '';
    const discount = card.querySelector('.discount')?.textContent?.trim() || '';
    const weight = card.querySelector('.weight')?.textContent?.trim() || '';
    const feature = card.querySelector('.feature')?.textContent?.trim() || '';
    const rating = card.querySelector('.rating')?.textContent?.trim() || '';
    const image = img ? img.src : '';

    const highlights = [
      { label: 'Brand', value: name.split(' ')[0] || 'N/A' },
      { label: 'Weight', value: weight || 'N/A' },
      { label: 'Key Feature', value: feature || 'N/A' },
      { label: 'Rating', value: rating || 'N/A' }
    ];

    const productData = {
      name, image, price, priceText, oldPriceText, discount,
      weight, feature, rating, images: [image],
      highlights, description: name + ' is a quality product available at the best price. Perfect for daily use with great value for money.'
    };

    localStorage.setItem('zeptoProductDetail', JSON.stringify(productData));
    window.location.href = 'product.html';
  });
});

});

