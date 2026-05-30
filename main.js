// ===== DATA =====
const products = [
  {
    id: 'huevos-rosados',
    category: 'huevos',
    name: 'Huevos Rosados',
    desc: 'Frescos, de gallinas en semilibertad. Bandeja de 30 unidades. Yema brillante, cáscara resistente.',
    price: 'S/ 18',
    unit: 'por bandeja',
    badge: 'Más pedido',
    color: '#F9E5D5',
    icon: `<svg width="56" height="70" viewBox="0 0 56 70"><ellipse cx="28" cy="38" rx="22" ry="28" fill="#F4C5A8" stroke="#E8A87A" stroke-width="1.5"/><ellipse cx="22" cy="30" rx="6" ry="8" fill="white" opacity="0.5"/></svg>`
  },
  {
    id: 'huevos-blancos',
    category: 'huevos',
    name: 'Huevos Blancos',
    desc: 'Producción estándar de alta calidad. Ideales para repostería y consumo diario. Bandeja 30 uds.',
    price: 'S/ 16',
    unit: 'por bandeja',
    badge: null,
    color: '#F5F0E8',
    icon: `<svg width="56" height="70" viewBox="0 0 56 70"><ellipse cx="28" cy="38" rx="22" ry="28" fill="#FDFBF7" stroke="#D2B48C" stroke-width="1.5"/><ellipse cx="22" cy="30" rx="6" ry="8" fill="white" opacity="0.6"/></svg>`
  },
  {
    id: 'huevos-campo',
    category: 'huevos',
    name: 'Huevos de Campo',
    desc: 'Gallinas criadas en campo abierto. Yema más oscura, sabor intenso y nutritivo. Media bandeja 15 uds.',
    price: 'S/ 12',
    unit: 'media bandeja',
    badge: 'Premium',
    color: '#EDE0C8',
    icon: `<svg width="56" height="70" viewBox="0 0 56 70"><ellipse cx="28" cy="38" rx="22" ry="28" fill="#D4BC8A" stroke="#A8855A" stroke-width="1.5"/><ellipse cx="22" cy="30" rx="6" ry="8" fill="white" opacity="0.4"/></svg>`
  },
  {
    id: 'gallinas-postura',
    category: 'gallinas',
    name: 'Gallinas de Postura',
    desc: 'Listas para producción. Razas Hy-Line y Lohmann Brown, entre 20–40 semanas de vida. Precio por unidad.',
    price: 'S/ 35',
    unit: 'por unidad',
    badge: 'Mayoreo',
    color: '#E8EDE0',
    icon: `<svg width="70" height="70" viewBox="0 0 70 70"><ellipse cx="38" cy="42" rx="24" ry="20" fill="#C8D8A0" stroke="#8BAA7A" stroke-width="1.5"/><circle cx="20" cy="28" r="14" fill="#D4C89A" stroke="#A8955A" stroke-width="1.5"/><path d="M28 22 Q32 16 36 20" stroke="#A8955A" stroke-width="1.5" fill="none"/><ellipse cx="18" cy="28" r="3" fill="#4A3F35"/></svg>`
  },
  {
    id: 'pollos-engorde',
    category: 'gallinas',
    name: 'Pollos de Engorde',
    desc: 'Criados con alimentación balanceada sin hormonas. Peso promedio 2.5–3 kg. Entrega vivos o beneficiados.',
    price: 'S/ 28',
    unit: 'por unidad',
    badge: null,
    color: '#EDE8D8',
    icon: `<svg width="70" height="70" viewBox="0 0 70 70"><ellipse cx="38" cy="44" rx="22" ry="18" fill="#E8D5B8" stroke="#C8A870" stroke-width="1.5"/><circle cx="22" cy="30" r="13" fill="#EDE0C8" stroke="#C8A870" stroke-width="1.5"/><path d="M26 24 Q30 18 34 22" stroke="#C8A870" stroke-width="1.5" fill="none"/></svg>`
  },
  {
    id: 'guano-organico',
    category: 'fertilizante',
    name: 'Guano Orgánico',
    desc: 'Fertilizante natural de alta calidad. Rico en nitrógeno y fósforo. Saco de 50kg, ideal para huertos y cultivos.',
    price: 'S/ 22',
    unit: 'saco 50kg',
    badge: 'Eco',
    color: '#DDE8D0',
    icon: `<svg width="60" height="70" viewBox="0 0 60 70"><rect x="10" y="20" width="40" height="42" rx="8" fill="#A8C878" stroke="#7A9B6A" stroke-width="1.5"/><rect x="16" y="14" width="28" height="12" rx="4" fill="#8BAA5A" stroke="#7A9B6A" stroke-width="1.5"/><text x="30" y="44" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="8" fill="#4A6A2A" font-weight="600">GUANO</text><text x="30" y="54" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="7" fill="#4A6A2A">ORGÁNICO</text></svg>`
  }
];

// Cart state
const cart = {};

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'todos') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'todos' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal in-view" data-category="${p.category}">
      <div class="product-card-img" style="background:${p.color};">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        ${p.icon}
      </div>
      <div class="product-card-body">
        <div class="product-name">${p.name}</div>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">${p.price} <span>${p.unit}</span></div>
          <a href="#contacto" class="btn-order" onclick="addToCart('${p.id}', '${p.name}', event)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Pedir
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

// ===== QUICK ORDER =====
function renderQuickOrder() {
  const qo = document.getElementById('quickOrder');
  qo.innerHTML = products.slice(0,4).map(p => `
    <div class="quick-product">
      <div class="quick-product-icon">${p.icon.replace('width="56" height="70" viewBox="0 0 56 70"','width="36" height="44" viewBox="0 0 56 70"').replace('width="70" height="70" viewBox="0 0 70 70"','width="36" height="36" viewBox="0 0 70 70"').replace('width="60" height="70" viewBox="0 0 60 70"','width="36" height="44" viewBox="0 0 60 70"')}</div>
      <div class="quick-product-info">
        <div class="quick-product-name">${p.name}</div>
        <div class="quick-product-price">${p.price} ${p.unit}</div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty('${p.id}', -1)">−</button>
        <span class="qty-num" id="qty-${p.id}">${cart[p.id] || 0}</span>
        <button class="qty-btn" onclick="changeQty('${p.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

function changeQty(id, delta) {
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  const el = document.getElementById('qty-'+id);
  if (el) el.textContent = cart[id];
  updateCartFloat();
  updateCartSummary();
}

function addToCart(id, name, e) {
  e.preventDefault();
  cart[id] = (cart[id] || 0) + 1;
  const el = document.getElementById('qty-'+id);
  if (el) el.textContent = cart[id];
  updateCartFloat();
  updateCartSummary();
  showToast('¡' + name + ' añadido al pedido!');
  setTimeout(() => { document.getElementById('contacto').scrollIntoView({behavior:'smooth'}); }, 400);
}

function updateCartFloat() {
  const total = Object.values(cart).reduce((a,b) => a+b, 0);
  const floatEl = document.getElementById('cart-float');
  document.getElementById('cart-count').textContent = total;
  if (total > 0) floatEl.classList.add('visible');
  else floatEl.classList.remove('visible');
}

function updateCartSummary() {
  const summary = document.getElementById('cartSummary');
  const txt = document.getElementById('cartText');
  const items = Object.entries(cart).filter(([,v]) => v > 0);
  if (items.length === 0) { summary.style.display='none'; return; }
  summary.style.display = 'block';
  txt.textContent = items.map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    return p ? `${qty}× ${p.name}` : '';
  }).filter(Boolean).join(', ');
}

function scrollToContact() {
  document.getElementById('contacto').scrollIntoView({behavior:'smooth'});
}

// ===== WHATSAPP SEND =====
function sendWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById('formName').value.trim();
  const phone = document.getElementById('formPhone').value.trim();
  const district = document.getElementById('formDistrict').value;
  const product = document.getElementById('formProduct').value;
  const notes = document.getElementById('formNotes').value.trim();

  const cartItems = Object.entries(cart).filter(([,v]) => v > 0);
  const cartText = cartItems.length > 0
    ? cartItems.map(([id,qty]) => { const p=products.find(x=>x.id===id); return p?`${qty}× ${p.name}`:''; }).join(', ')
    : '';

  let msg = `¡Hola Geli! 🥚\n\n`;
  if (name) msg += `*Nombre:* ${name}\n`;
  if (phone) msg += `*Teléfono:* ${phone}\n`;
  if (district) msg += `*Distrito:* ${district}\n`;
  if (product) msg += `*Producto:* ${product}\n`;
  if (cartText) msg += `*Selección rápida:* ${cartText}\n`;
  if (notes) msg += `*Notas:* ${notes}\n`;
  msg += `\n_Enviado desde geligranja.pe_`;

  if (!name && !product && !cartText) {
    showToast('Por favor completa al menos tu nombre y producto.');
    return;
  }
  window.open(`https://wa.me/51956960380?text=${encodeURIComponent(msg)}`, '_blank');
}

// ===== YEMITA =====
const yemitaPhrases = [
  '¡Hola! ¿Buscas los huevos más frescos? 🥚',
  '¿Quieres visitarnos en la granja?',
  'Pedidos al por mayor con descuento especial ✨',
  '¡Del campo a tu mesa, con amor! 💛',
  'Entrega el mismo día en Pisco y Chincha 🚚',
  '¿Necesitas guano orgánico para tu huerto?',
  'Soy Yemita, tu asistente de confianza 😊'
];
let yemitaIdx = 0;
let yemitaTimer = null;

function showYemitaBubble(text) {
  const b = document.getElementById('yemita-bubble');
  b.textContent = text;
  b.classList.add('visible');
  clearTimeout(yemitaTimer);
  yemitaTimer = setTimeout(() => b.classList.remove('visible'), 4500);
}

function yemitaClick() {
  showYemitaBubble(yemitaPhrases[yemitaIdx % yemitaPhrases.length]);
  yemitaIdx++;
}

// Auto phrases
setTimeout(() => { showYemitaBubble(yemitaPhrases[0]); yemitaIdx=1; }, 3000);
setInterval(() => {
  if (!document.getElementById('yemita-bubble').classList.contains('visible')) {
    showYemitaBubble(yemitaPhrases[yemitaIdx % yemitaPhrases.length]);
    yemitaIdx++;
  }
}, 12000);

// Eye follow cursor
document.addEventListener('mousemove', (e) => {
  const svg = document.getElementById('yemita-svg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  const cx = rect.left + rect.width/2;
  const cy = rect.top + rect.height/2;
  const dx = Math.max(-3, Math.min(3, (e.clientX - cx) / 60));
  const dy = Math.max(-2, Math.min(2, (e.clientY - cy) / 80));
  document.getElementById('yemita-eyes').style.transform = `translate(${dx}px, ${dy}px)`;
});

// ===== CURSOR =====
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let rx=0, ry=0, tx=0, ty=0;
document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; dot.style.left=tx+'px'; dot.style.top=ty+'px'; });
function animRing() {
  rx += (tx-rx)*0.18; ry += (ty-ry)*0.18;
  ring.style.left=Math.round(rx)+'px'; ring.style.top=Math.round(ry)+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a, button, .product-card, .quick-product').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width='48px'; ring.style.height='48px'; ring.style.opacity='0.9'; });
  el.addEventListener('mouseleave', () => { ring.style.width='32px'; ring.style.height='32px'; ring.style.opacity='0.6'; });
});

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60);
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
  } else {
    links.style.cssText = 'display:flex;flex-direction:column;position:absolute;top:70px;left:0;right:0;background:rgba(253,251,247,0.98);padding:1.5rem 5%;gap:1.2rem;backdrop-filter:blur(16px);border-bottom:1px solid rgba(210,180,140,0.25);';
  }
}
// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    if (window.innerWidth < 900) links.style.display = 'none';
  });
});

// ===== INIT =====
renderProducts();
renderQuickOrder();
