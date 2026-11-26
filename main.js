// main.js – Weekly Fashion African Style Marketplace
// Full interactive JS: products, cart, delivery, modals, chat, auth, animations

// ─────────────────── PRODUCT DATA ───────────────────
const PRODUCTS = {
  1: {
    id: 1, category: 'dress',
    name: 'Ankara Print Wrap Dress',
    priceKsh: 8500,
    img: 'https://images.unsplash.com/photo-1519415901693-3bc6eddd3a94?auto=format&fit=crop&w=400&q=80',
    seller: 'Azania Boutique',
    rating: 5,
    description: 'Vibrant Ankara print wrap dress. Perfect for any occasion – work, events or everyday wear.',
    fabric: '100% cotton Ankara print. Hand wash recommended.',
    reviews: [
      { author: 'Amira K.', rating: 5, comment: 'Absolutely stunning! Great quality.' },
      { author: 'Nelly O.', rating: 5, comment: 'Fast delivery and perfect fit!' }
    ]
  },
  2: {
    id: 2, category: 'shirt',
    name: 'Kente Print Men\'s Shirt',
    priceKsh: 4800,
    img: 'https://images.unsplash.com/photo-1591305324539-c91c2d6a175b?auto=format&fit=crop&w=400&q=80',
    seller: 'Jua Kali Fashion',
    rating: 4,
    description: 'Bold Kente-inspired print shirt for the stylish African man. Great for casual or formal wear.',
    fabric: '100% breathable cotton. Machine wash cold.',
    reviews: [
      { author: 'David M.', rating: 4, comment: 'Great shirt, very comfortable!' }
    ]
  },
  3: {
    id: 3, category: 'shoes',
    name: 'Handcrafted Leather Sandals',
    priceKsh: 6500,
    img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80',
    seller: 'Msichana Wear',
    rating: 5,
    description: 'Hand-stitched genuine leather sandals. Durable, comfortable and stylish for everyday wear.',
    fabric: 'Genuine cowhide leather upper and sole.',
    reviews: [
      { author: 'Joy W.', rating: 5, comment: 'Best sandals I\'ve ever bought in Nairobi!' },
      { author: 'Peter N.', rating: 5, comment: 'Incredibly well made, very comfortable.' }
    ]
  },
  4: {
    id: 4, category: 'accessory',
    name: 'Maasai Beaded Necklace',
    priceKsh: 3200,
    img: 'https://images.unsplash.com/photo-1519002580650-2fcf4b97b3d8?auto=format&fit=crop&w=400&q=80',
    seller: 'Azania Boutique',
    rating: 5,
    description: 'Traditional Maasai hand-made beaded necklace. Beautiful for gifting or everyday accessorising.',
    fabric: 'Hand-made glass and seed beads on wire.',
    reviews: []
  },
  5: {
    id: 5, category: 'dress',
    name: 'Kitenge A-Line Skirt',
    priceKsh: 5200,
    img: 'https://images.unsplash.com/photo-1517806722864-9fa29713f316?auto=format&fit=crop&w=400&q=80',
    seller: 'Msichana Wear',
    rating: 4,
    description: 'Colourful Kitenge A-line skirt. Flattering cut, available in multiple print patterns.',
    fabric: 'Cotton Kitenge blend. Hand wash cold.',
    reviews: [
      { author: 'Grace N.', rating: 4, comment: 'Beautiful fabric and great fit.' }
    ]
  },
  6: {
    id: 6, category: 'shoes',
    name: 'African Print Sneakers',
    priceKsh: 7900,
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
    seller: 'Jua Kali Fashion',
    rating: 5,
    description: 'Bold African-print sneakers that make a statement. Canvas upper, rubber sole. Very comfortable.',
    fabric: 'Cotton canvas upper, rubber sole.',
    reviews: [
      { author: 'Mike O.', rating: 5, comment: 'So unique! Get compliments everywhere I go.' }
    ]
  },
  7: {
    id: 7, category: 'accessory',
    name: 'Woven Sisal Handbag',
    priceKsh: 4100,
    img: 'https://images.unsplash.com/photo-1523229297720-2dd9467b8d03?auto=format&fit=crop&w=400&q=80',
    seller: 'Azania Boutique',
    rating: 4,
    description: 'Eco-friendly hand-woven sisal handbag. Spacious and stylish for markets, beach or everyday use.',
    fabric: 'Natural sisal fibre, leather handles.',
    reviews: []
  },
  8: {
    id: 8, category: 'shirt',
    name: 'Linen Dashiki Top',
    priceKsh: 3800,
    img: 'https://images.unsplash.com/photo-1528366012686-2c5b016309f1?auto=format&fit=crop&w=400&q=80',
    seller: 'Jua Kali Fashion',
    rating: 4,
    description: 'Light and airy linen Dashiki top. Classic African design with a modern slim fit.',
    fabric: '100% linen. Machine wash cold, lay flat to dry.',
    reviews: [
      { author: 'Amara J.', rating: 4, comment: 'Very light and breathable, perfect for Nairobi weather.' }
    ]
  }
};

// ─────────────────── HELPERS ───────────────────
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
let cart = [];
let currentDelivery = 'standard';
const FREE_SHIPPING_GOAL = 10000;

// ─────────────────── NAVBAR SCROLL EFFECT ───────────────────
window.addEventListener('scroll', () => {
  const navbar = $('#navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ─────────────────── HAMBURGER MENU ───────────────────
function initHamburger() {
  const btn = $('#hamburger');
  const links = $('#nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });
}

// ─────────────────── PRODUCT RENDERING ───────────────────
function renderProducts(filter = 'all') {
  const grid = $('#trending-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const items = filter === 'all'
    ? Object.values(PRODUCTS)
    : Object.values(PRODUCTS).filter(p => p.category === filter);

  items.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.07}s`;
    card.style.animation = 'fadeInUp 0.5s ease both';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="price">Ksh ${p.priceKsh.toLocaleString()}</p>
        <p style="font-size:0.8rem;color:#555;margin-bottom:0.3rem;">${p.seller} · ${'★'.repeat(p.rating)}</p>
        <div class="actions">
          <button class="btn secondary-btn" type="button" onclick="openProductDetails(${p.id})">View Details</button>
          <button class="btn primary-btn" type="button" onclick="quickAddToCart(${p.id})">Add to Cart</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

// ─────────────────── PRODUCT FILTERS ───────────────────
function initFilters() {
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
}

// ─────────────────── PRODUCT MODAL ───────────────────
function openProductDetails(id) {
  const p = PRODUCTS[id];
  if (!p) return;
  $('#modal-img').src = p.img;
  $('#modal-name').textContent = p.name;
  $('#modal-price').textContent = `Ksh ${p.priceKsh.toLocaleString()}`;
  $('#modal-description').textContent = p.description;
  $('#modal-fabric').textContent = p.fabric;
  const rList = $('#modal-reviews');
  rList.innerHTML = p.reviews.length
    ? p.reviews.map(r => `<div class="review"><strong>${r.author}</strong> – ${'★'.repeat(r.rating)}<br>${r.comment}</div>`).join('')
    : '<p style="color:#888;font-size:0.85rem;">No reviews yet. Be the first!</p>';
  $('#product-modal').dataset.currentId = id;
  $('#product-modal').classList.remove('hidden');

  // Size option click
  $$('.size-opt').forEach(el => {
    el.addEventListener('click', () => {
      $$('.size-opt').forEach(s => s.classList.remove('selected'));
      el.classList.add('selected');
    });
  });
}

function closeProductDetails() { $('#product-modal').classList.add('hidden'); }
function openSizeGuide() { $('#size-guide').classList.remove('hidden'); }
function closeSizeGuide() { $('#size-guide').classList.add('hidden'); }

// ─────────────────── CART ───────────────────
function addToCart() {
  const id = Number($('#product-modal')?.dataset.currentId);
  if (!id || !PRODUCTS[id]) return;
  pushToCart(PRODUCTS[id]);
  closeProductDetails();
}

function quickAddToCart(id) {
  if (!PRODUCTS[id]) return;
  pushToCart(PRODUCTS[id]);
}

function pushToCart(product) {
  cart.push(product);
  updateCartUI();
  toggleCart(true);
  showToast(`✅ ${product.name} added to cart!`);
}

function updateCartUI() {
  const list = $('#cart-items');
  list.innerHTML = '';
  let subtotal = 0;

  cart.forEach((p, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${p.name}<br><strong>Ksh ${p.priceKsh.toLocaleString()}</strong></span>`;
    const rm = document.createElement('button');
    rm.className = 'btn secondary-btn';
    rm.type = 'button';
    rm.textContent = '✕';
    rm.onclick = () => { cart.splice(idx, 1); updateCartUI(); };
    li.appendChild(rm);
    list.appendChild(li);
    subtotal += p.priceKsh;
  });

  const deliveryFee = getDeliveryFee(currentDelivery, subtotal);
  const total = subtotal + deliveryFee;

  $('#cart-subtotal').textContent = `Ksh ${subtotal.toLocaleString()}`;
  $('#cart-count').textContent = cart.length;
  $('#shipping-label').textContent = `Ksh ${subtotal.toLocaleString()} / ${FREE_SHIPPING_GOAL.toLocaleString()}`;
  const pct = Math.min((subtotal / FREE_SHIPPING_GOAL) * 100, 100);
  $('#shipping-progress').style.width = `${pct}%`;

  // Update order total in checkout if open
  const otEl = $('#order-total');
  if (otEl) otEl.textContent = `Ksh ${total.toLocaleString()}`;
}

function toggleCart(open) {
  const drawer = $('#cart-drawer');
  const overlay = $('#cart-overlay');
  if (!drawer) return;
  if (open) {
    drawer.classList.add('open');
    overlay?.classList.add('active');
  } else {
    drawer.classList.remove('open');
    overlay?.classList.remove('active');
  }
}

// ─────────────────── DELIVERY ───────────────────
function getDeliveryFee(method, subtotal) {
  if (method === 'pickup') return 0;
  if (method === 'express') return 500;
  return subtotal >= FREE_SHIPPING_GOAL ? 0 : 350; // standard
}

function updateDeliveryFee(method) {
  currentDelivery = method;
  const subtotal = cart.reduce((s, p) => s + p.priceKsh, 0);
  const fee = getDeliveryFee(method, subtotal);
  const feeEl = $('#delivery-fee');
  if (feeEl) feeEl.textContent = fee === 0 ? 'Free' : `Ksh ${fee.toLocaleString()}`;
  const otEl = $('#order-total');
  if (otEl) otEl.textContent = `Ksh ${(subtotal + fee).toLocaleString()}`;
}

function openDeliveryModal() { $('#delivery-modal').classList.remove('hidden'); }
function closeDeliveryModal() { $('#delivery-modal').classList.add('hidden'); }

// ─────────────────── CHECKOUT ───────────────────
function goToCheckout() {
  if (cart.length === 0) { showToast('⚠️ Your cart is empty!'); return; }
  updateDeliveryFee(currentDelivery);
  updateCartUI();
  $('#checkout').classList.remove('hidden');
  toggleCart(false);
}
function closeCheckout() { $('#checkout').classList.add('hidden'); }

// ─────────────────── AUTH MODAL ───────────────────
function openAuthModal() { $('#auth-modal').classList.remove('hidden'); }
function closeAuthModal() { $('#auth-modal').classList.add('hidden'); }

function switchAuthRole(role) {
  $('#auth-role').value = role;
  $$('.role-btn').forEach(b => b.classList.remove('active', 'primary-btn'));
  const target = role === 'customer' ? $('#customer-tab') : $('#seller-tab');
  target?.classList.add('active', 'primary-btn');
}

// ─────────────────── EMAIL POPUP ───────────────────
function openEmailPopup() { $('#email-popup').classList.remove('hidden'); }
function closeEmailPopup() { $('#email-popup').classList.add('hidden'); }

// ─────────────────── TAILOR CHAT ───────────────────
function openTailorChat(tailorName) {
  const nameEl = $('#chat-tailor-name');
  if (nameEl) nameEl.textContent = `Chatting with: ${tailorName}`;
  const win = $('#chat-window');
  if (win && win.children.length === 0) {
    addChatBubble(win, 'bot', `Hi! I'm ${tailorName}. How can I help you today? Tell me about your custom outfit idea! ✂️`);
  }
  $('#tailor-chat-modal').classList.remove('hidden');
}
function closeTailorChat() { $('#tailor-chat-modal').classList.add('hidden'); }

function sendChatMessage() {
  const input = $('#chat-input');
  const win = $('#chat-window');
  if (!input?.value.trim()) return;
  addChatBubble(win, 'user', input.value.trim());
  input.value = '';
  setTimeout(() => {
    addChatBubble(win, 'bot', 'Thanks! I can create a custom outfit based on your measurements and preferred fabric. Please share your details and I\'ll send you a quote within 24 hours. 🧵');
    win.scrollTop = win.scrollHeight;
  }, 800);
}

// ─────────────────── AI CHAT ───────────────────
function openAIChat() { $('#ai-chat-modal').classList.remove('hidden'); }
function closeAIChat() { $('#ai-chat-modal').classList.add('hidden'); }

const AI_RESPONSES = [
  'I can help you find the perfect African outfit! Are you shopping for yourself or as a gift? 🎁',
  'We have stunning Ankara dresses starting from Ksh 5,200. Would you like to filter by size or colour?',
  'Our artisans can create custom outfits in 5–7 days. Would you like me to connect you with a tailor?',
  'Looking for shoes? We have handcrafted leather sandals and African print sneakers in stock! 👟',
  'Free delivery is available on orders over Ksh 10,000. Want me to help you reach that threshold? 😊',
  'Our top-rated stores include Azania Boutique, Jua Kali Fashion and Msichana Wear. Shall I show their collections?',
  'You can pay via M-Pesa, Visa or Mastercard at checkout. Super simple and secure! 🔒',
];
let aiIdx = 0;

function sendAIMessage() {
  const input = $('#ai-chat-input');
  const win = $('#ai-chat-window');
  if (!input?.value.trim()) return;
  addChatBubble(win, 'user', input.value.trim());
  input.value = '';
  setTimeout(() => {
    addChatBubble(win, 'bot', AI_RESPONSES[aiIdx % AI_RESPONSES.length]);
    aiIdx++;
    win.scrollTop = win.scrollHeight;
  }, 700);
}

function addChatBubble(container, type, text) {
  if (!container) return;
  const div = document.createElement('div');
  div.className = `chat-message ${type}`;
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ─────────────────── TOAST NOTIFICATION ───────────────────
function showToast(message) {
  let toast = $('#toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);
      background:var(--green);color:#fff;padding:0.75rem 1.5rem;
      border-radius:30px;font-size:0.9rem;font-weight:600;z-index:9999;
      box-shadow:0 4px 15px rgba(0,100,0,0.4);opacity:0;transition:opacity 0.3s;white-space:nowrap;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// ─────────────────── SCROLL ANIMATIONS ───────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease both';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.category-card, .artisan-card, .store-card, .inspiration-card, .reviews-card, .newsletter-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ─────────────────── SEARCH ───────────────────
function handleSearch() {
  const term = $('#search-input')?.value.trim().toLowerCase();
  if (!term) return;
  const matches = Object.values(PRODUCTS).filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term) ||
    p.seller.toLowerCase().includes(term)
  );
  if (matches.length) {
    document.querySelector('#trending-products')?.scrollIntoView({ behavior: 'smooth' });
    const grid = $('#trending-grid');
    grid.innerHTML = '';
    matches.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.animation = `fadeInUp 0.5s ease ${i * 0.07}s both`;
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" />
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="price">Ksh ${p.priceKsh.toLocaleString()}</p>
          <p style="font-size:0.8rem;color:#555;margin-bottom:0.3rem;">${p.seller}</p>
          <div class="actions">
            <button class="btn secondary-btn" onclick="openProductDetails(${p.id})">View Details</button>
            <button class="btn primary-btn" onclick="quickAddToCart(${p.id})">Add to Cart</button>
          </div>
        </div>`;
      grid.appendChild(card);
    });
    showToast(`🔍 Found ${matches.length} result(s) for "${term}"`);
  } else {
    showToast(`😕 No results found for "${term}"`);
  }
}

// ─────────────────── DOMContentLoaded ───────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initFilters();
  initHamburger();
  initScrollAnimations();

  // Nav actions
  $('#buy-now')?.addEventListener('click', openAuthModal);
  $('#login-btn')?.addEventListener('click', openAuthModal);
  $('#cart-btn')?.addEventListener('click', () => toggleCart(true));
  $('#cart-overlay')?.addEventListener('click', () => toggleCart(false));
  $('#checkout-btn')?.addEventListener('click', goToCheckout);
  $('#become-seller-btn')?.addEventListener('click', openAuthModal);
  $('#become-seller-cta')?.addEventListener('click', openAuthModal);
  $('#footer-seller-link')?.addEventListener('click', e => { e.preventDefault(); openAuthModal(); });
  $('#delivery-info-btn')?.addEventListener('click', openDeliveryModal);
  $('#ai-chat-btn')?.addEventListener('click', openAIChat);
  $('#search-btn')?.addEventListener('click', handleSearch);
  $('#search-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleSearch(); });

  // Shop collection scroll
  $('#shop-collection-btn')?.addEventListener('click', () => {
    document.querySelector('#trending-products')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Forms
  $('#auth-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const role = $('#auth-role')?.value;
    showToast(`🎉 Welcome! Account created as ${role === 'seller' ? 'Seller' : 'Customer'}.`);
    closeAuthModal();
    e.target.reset();
  });

  $('#newsletter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]')?.value;
    showToast(`📧 10% discount code sent to ${email}!`);
    e.target.reset();
  });

  $('#email-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]')?.value;
    showToast(`🎁 10% off code sent to ${email}!`);
    closeEmailPopup();
    e.target.reset();
  });

  $('#checkout-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const subtotal = cart.reduce((s, p) => s + p.priceKsh, 0);
    const fee = getDeliveryFee(currentDelivery, subtotal);
    const total = subtotal + fee;
    showToast(`✅ Order placed! Total: Ksh ${total.toLocaleString()}. Thank you! 🎉`);
    closeCheckout();
    cart = [];
    updateCartUI();
    e.target.reset();
  });

  // Chat enter key
  $('#chat-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });
  $('#ai-chat-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendAIMessage(); });

  // Email popup – show after 5 seconds on first visit
  if (!sessionStorage.getItem('popup_shown')) {
    setTimeout(() => {
      openEmailPopup();
      sessionStorage.setItem('popup_shown', '1');
    }, 5000);
  }

  // Close modals with Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $$('.modal:not(.hidden)').forEach(m => m.classList.add('hidden'));
      toggleCart(false);
    }
  });
});
