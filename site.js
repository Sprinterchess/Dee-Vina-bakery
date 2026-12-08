/* ================= Dee Vina Cakes and Pastries — shared script ================= */

tailwind.config = {
  darkMode: 'class',
  theme: { extend: {
    colors: {
      bg: 'rgb(var(--bg) / <alpha-value>)', soft: 'rgb(var(--soft) / <alpha-value>)',
      card: 'rgb(var(--card) / <alpha-value>)', line: 'rgb(var(--line) / <alpha-value>)',
      ink: 'rgb(var(--ink) / <alpha-value>)', muted: 'rgb(var(--muted) / <alpha-value>)',
      accent: 'rgb(var(--accent) / <alpha-value>)', accentDark: 'rgb(var(--accent-dark) / <alpha-value>)',
      accentSoft: 'rgb(var(--accent-soft) / <alpha-value>)', sage: 'rgb(var(--sage) / <alpha-value>)',
      sageSoft: 'rgb(var(--sage-soft) / <alpha-value>)', gold: 'rgb(var(--gold) / <alpha-value>)',
      goldSoft: 'rgb(var(--gold-soft) / <alpha-value>)', wa: { 500: '#25D366', 600: '#1EBE5D' }
    },
    fontFamily: { serif: ['"Playfair Display"', 'Georgia', 'serif'], sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
  } }
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const fmt = n => '₦' + Number(n).toLocaleString('en-NG');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- theme (runs immediately to avoid a flash) ---------- */
(function () {
  const saved = store.get('dv_theme', null);
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
})();
function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  store.set('dv_theme', dark ? 'dark' : 'light');
}

/* ---------- business details & menu (edit here) ---------- */
const BAKERY = {
  whatsapp: '2349137049566', display: '+234 913 704 9566', deliveryFee: 3500,
  address: 'Dee Vina Kitchen, Plot 14 Orchid Close, Lekki / Kamazo',
  email: 'orders@deevinacakes.com'
};
const WA = (msg = 'Hello Dee Vina Cakes and Pastries! I would like to place an order.') =>
  `https://wa.me/${BAKERY.whatsapp}?text=${encodeURIComponent(msg)}`;

const PRODUCTS = [
  { id: 'puff', name: 'Golden Nigerian Puff Puff', cat: 'Nigerian Pastries', unit: 100, badge: '₦100 Each',
    desc: 'Warm, golden, fluffy Nigerian fried dough balls with a lightly crisp exterior and soft, airy center, freshly fried to order.',
    notes: '₦100 Each • Freshly Fried • Party Favorite',
    variants: [{ id: 'p10', label: '10 pcs', sub: 'Snack Pack', price: 1000 }, { id: 'p20', label: '20 pcs', sub: 'Party Pack', price: 2000 }, { id: 'p50', label: '50 pcs', sub: 'Event Pack', price: 5000 }],
    img: 'https://images.unsplash.com/photo-1626094309830-abbb0c99da4a?auto=format&fit=crop&w=800&q=80' },
  { id: 'donut', name: 'Soft Glazed & Sugared Doughnuts', cat: 'Nigerian Pastries', unit: 250, badge: '₦250 Each',
    desc: 'Soft, pillowy ring doughnuts fried to a light golden brown and tossed in fine sugar or a light vanilla glaze.',
    notes: '₦250 Each • Soft & Pillowy • Fresh',
    variants: [{ id: 'd4', label: '4 pcs', sub: 'Snack Pack', price: 1000 }, { id: 'd6', label: '6 pcs', sub: 'Half Dozen', price: 1500 }, { id: 'd12', label: '12 pcs', sub: 'Dozen Box', price: 3000 }],
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80' },
  { id: 'pie', name: 'Nigerian Beef Meat Pie', cat: 'Nigerian Pastries', unit: 700, badge: '₦700 Each',
    desc: 'Rich, flaky shortcrust pastry generously filled with seasoned minced beef, diced Irish potatoes, and sweet carrots.',
    notes: '₦700 Each • Flaky Crust • Beef Filling',
    variants: [{ id: 'm3', label: '3 pcs', sub: 'Mini Box', price: 2100 }, { id: 'm6', label: '6 pcs', sub: 'Snack Box', price: 4200 }, { id: 'm10', label: '10 pcs', sub: 'Party Box', price: 7000 }],
    img: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80' },
  { id: 'cup', name: 'Frosted Butter & Chocolate Cupcakes', cat: 'Nigerian Pastries', unit: 700, badge: '₦700 Each',
    desc: 'Soft, moist vanilla or chocolate cupcakes crowned with a smooth swirl of basic buttercream or whipped cream frosting.',
    notes: '₦700 Each • Vanilla or Chocolate • No Fondant',
    variants: [{ id: 'c4', label: '4 pcs', sub: 'Box of 4', price: 2800 }, { id: 'c6', label: '6 pcs', sub: 'Box of 6', price: 4200 }, { id: 'c12', label: '12 pcs', sub: 'Box of 12', price: 8400 }],
    img: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80' },
  { id: 'bv', name: 'Simple Butter / Vanilla Sponge Cake', cat: 'Everyday Cakes (No Fondant)', badge: 'No Fondant',
    desc: 'Light, fluffy butter and vanilla sponge cake finished with clean, basic buttercream or whipped cream frosting. Strictly no fondant.',
    notes: 'Butter / Vanilla • Basic Frosting • No Fondant',
    variants: [{ id: 'b6', label: '6" Inches', sub: '8–10 guests', price: 22000 }, { id: 'b8', label: '8" Inches', sub: '14–16 guests', price: 25000 }, { id: 'b10', label: '10" Inches', sub: '22–25 guests', price: 28000 }],
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80' },
  { id: 'cv', name: 'Chocolate / Red Velvet Cake', cat: 'Everyday Cakes (No Fondant)', badge: 'No Fondant',
    desc: 'Moist rich chocolate or classic red velvet cake coated in smooth, basic buttercream or whipped frosting. Fondant-free.',
    notes: 'Chocolate or Velvet • Basic Frosting • No Fondant',
    variants: [{ id: 'v6', label: '6" Inches', sub: '8–10 guests', price: 24000 }, { id: 'v8', label: '8" Inches', sub: '14–16 guests', price: 26000 }, { id: 'v10', label: '10" Inches', sub: '22–25 guests', price: 28000 }],
    img: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80' }
];


const BUILD = {
  sizes: [
    { id: 's6', name: '6" Inches Round Cake', sub: '8–10 guests', price: 22000, premium: 2000 },
    { id: 's8', name: '8" Inches Round Cake', sub: '14–16 guests', price: 25000, premium: 1000 },
    { id: 's10', name: '10" Inches Round Cake', sub: '22–25 guests', price: 28000, premium: 0 }],
  sponges: [
    { id: 'butter', name: 'Simple Butter Sponge', sub: 'Classic Nigerian-style butter cake crumb', color: '#F6E7C1', premium: false },
    { id: 'vanilla', name: 'Classic Vanilla Sponge', sub: 'Soft, aromatic vanilla layers', color: '#FAF0D7', premium: false },
    { id: 'choc', name: 'Rich Chocolate Cake', sub: 'Moist dark cocoa sponge', color: '#4A2E25', premium: true },
    { id: 'velvet', name: 'Classic Red Velvet', sub: 'Soft crimson cocoa velvet sponge', color: '#9E3632', premium: true }],
  fillings: [
    { id: 'vb', name: 'Smooth Vanilla Buttercream', sub: 'Light and creamy (No Fondant)' },
    { id: 'wc', name: 'Light Whipped Cream', sub: 'Fresh and airy (No Fondant)' },
    { id: 'cb', name: 'Chocolate Buttercream', sub: 'Rich cocoa coat (No Fondant)' },
    { id: 'cc', name: 'Cream Cheese Frosting', sub: 'Smooth swirl, great on velvet' }],
  styles: [
    { id: 'smooth', name: 'Basic Smooth Frosting', sub: 'Clean, neat everyday coat' },
    { id: 'piped', name: 'Swirl & Border Piping', sub: 'Shell border and rosettes' },
    { id: 'sprinkles', name: 'Frosting + Sprinkles', sub: 'Smooth coat with colorful sprinkles' },
    { id: 'drip', name: 'Frosting + Chocolate Drip', sub: 'Simple chocolate drizzle' }]
};

/* ---------- cart (shared across pages via localStorage) ---------- */
let cart = store.get('dv_cart', []);
const saveCart = () => store.set('dv_cart', cart);

function addToCart(it, silent) {
  const ex = cart.find(c => c.key === it.key);
  if (ex) ex.qty += it.qty; else cart.push(it);
  renderCart();
  if (!silent) toast('Added to Order Bag', `${it.name} • ${it.details.split(' (')[0].split(' • ')[0]}`);
}
function updateItemQty(key, d) {
  const i = cart.findIndex(c => c.key === key); if (i < 0) return;
  cart[i].qty += d; if (cart[i].qty <= 0) cart.splice(i, 1);
  renderCart();
}
function renderCart() {
  saveCart();
  const badge = $('#cart-badge'); if (!badge) return;
  badge.textContent = cart.reduce((s, c) => s + c.qty, 0);
  const box = $('#cart-items'), form = $('#checkout-form');
  if (!cart.length) {
    form.classList.add('hidden');
    box.innerHTML = `<div class="text-center py-14 px-4"><h4 class="font-serif text-xl font-bold mb-2">Your order bag is empty</h4><p class="text-sm text-muted mb-6">Add pastries or cakes to send your order via WhatsApp.</p><button onclick="toggleCart(false)" class="px-6 py-2.5 rounded-full bg-ink text-bg text-sm font-semibold">Keep Browsing</button></div>`;
    return;
  }
  form.classList.remove('hidden');
  box.innerHTML = cart.map(c => `
    <div class="bg-card p-4 rounded-2xl border border-line flex justify-between gap-3">
      <div class="flex-1 min-w-0">
        <h5 class="font-serif font-bold leading-snug">${c.name}</h5>
        <p class="text-xs text-muted mt-1 leading-relaxed">${c.details}</p>
        <p class="text-sm font-bold text-accent mt-2 tabular-nums">${fmt(c.price * c.qty)}${c.qty > 1 ? ` <span class="text-xs font-medium text-muted">(${fmt(c.price)} × ${c.qty})</span>` : ''}</p>
      </div>
      <div class="flex flex-col items-end justify-between shrink-0">
        <button type="button" onclick="updateItemQty('${c.key}',-${c.qty})" class="text-xs text-muted hover:text-accent font-medium">Remove</button>
        <div class="inline-flex items-center bg-soft rounded-full border border-line">
          <button type="button" onclick="updateItemQty('${c.key}',-1)" aria-label="Less" class="w-7 h-7 font-bold hover:text-accent">−</button>
          <span class="px-2 text-xs font-bold tabular-nums">${c.qty}</span>
          <button type="button" onclick="updateItemQty('${c.key}',1)" aria-label="More" class="w-7 h-7 font-bold hover:text-accent">+</button>
        </div>
      </div>
    </div>`).join('');
  const sub = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const del = $('input[name="fulfillment"]:checked').value === 'delivery';
  $('#delivery-field').classList.toggle('hidden', !del);
  $('#customer-address').required = del;
  $('#cart-subtotal').textContent = fmt(sub);
  $('#cart-fulfil').textContent = del ? fmt(BAKERY.deliveryFee) : 'Free Pickup';
  $('#cart-total').textContent = fmt(sub + (del ? BAKERY.deliveryFee : 0));
}
function toggleCart(open) {
  const d = $('#cart-drawer'), b = $('#cart-backdrop');
  if (open) { b.classList.remove('hidden'); setTimeout(() => { b.classList.remove('opacity-0'); d.classList.remove('translate-x-full'); }, 10); document.body.style.overflow = 'hidden'; }
  else { b.classList.add('opacity-0'); d.classList.add('translate-x-full'); setTimeout(() => b.classList.add('hidden'), 300); document.body.style.overflow = ''; }
}
function submitOrder(e) {
  e.preventDefault(); if (!cart.length) return;
  const v = id => $(id).value.trim();
  const name = v('#customer-name'), phone = v('#customer-phone'), date = $('#order-date').value, notes = v('#order-notes'), addr = v('#customer-address');
  const del = $('input[name="fulfillment"]:checked').value === 'delivery';
  const sub = cart.reduce((s, c) => s + c.price * c.qty, 0), total = sub + (del ? BAKERY.deliveryFee : 0);
  const ref = '#DV-' + Math.floor(1000 + Math.random() * 9000);
  const lines = cart.map((c, i) => `${i + 1}. *${c.name}* (×${c.qty})\n   _${c.details}_\n   Price: ${fmt(c.price * c.qty)}`).join('\n\n');
  const msg = ['🎂 *NEW ORDER — DEE VINA CAKES AND PASTRIES*', `Order Ref: *${ref}*`, '--------------------------------',
    `👤 *Customer:* ${name}`, `📞 *Phone:* ${phone}`, `📅 *Event / Pickup Date:* ${date}`,
    `🚚 *Fulfillment:* ${del ? `Dispatch Delivery (${addr})` : 'Kitchen Pickup (Free)'}`, notes ? `📝 *Notes:* ${notes}` : null,
    '--------------------------------', '*ORDER ITEMS:*', lines, '--------------------------------',
    `Subtotal: ${fmt(sub)}`, `Delivery: ${del ? fmt(BAKERY.deliveryFee) : '₦0 (Pickup)'}`, `💰 *ESTIMATED TOTAL: ${fmt(total)}*`, '',
    'Please confirm availability and send account details for payment. Thank you!'].filter(Boolean).join('\n');
  const url = WA(msg);
  $('#r-name').textContent = name; $('#r-id').textContent = ref; $('#r-date').textContent = date;
  $('#r-method').textContent = del ? 'Dispatch Delivery' : 'Kitchen Pickup'; $('#r-total').textContent = fmt(total);
  $('#r-link').href = url;
  $('#r-items').innerHTML = cart.map(c => `<li class="flex justify-between gap-2"><span>${c.qty}× ${c.name}</span><span class="tabular-nums shrink-0">${fmt(c.price * c.qty)}</span></li>`).join('');
  window.open(url, '_blank', 'noopener');
  cart = []; renderCart(); toggleCart(false);
  $('#receipt').classList.replace('hidden', 'flex');
}
let toastTimer;
function toast(title, sub) {
  const t = $('#toast'); $('#toast-title').textContent = title; $('#toast-sub').textContent = sub || '';
  t.classList.remove('translate-y-24', 'opacity-0'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('translate-y-24', 'opacity-0'), 2800);
}

/* ---------- shared layout: header, footer, drawer ---------- */
const NAV = [['index.html', 'Home', 'home'], ['menu.html', 'Menu & Prices', 'menu'], ['cakes.html', 'Cake Builder', 'cakes'], ['calculator.html', 'Pastry Calculator', 'calc'], ['about.html', 'About & FAQ', 'about']];
const WA_ICON = '<svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"/></svg>';

function mountShell(page) {
  const links = NAV.map(([h, t, k]) => `<a href="${h}" class="px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${k === page ? 'bg-accentSoft text-accent' : 'text-ink/80 hover:text-accent'}">${t}</a>`).join('');
  const mlinks = NAV.map(([h, t, k]) => `<a href="${h}" class="block px-4 py-3 rounded-xl font-medium ${k === page ? 'bg-accentSoft text-accent' : 'hover:bg-soft'}">${t}</a>`).join('');
  const header = `
  <div class="bg-[#3D2B24] text-[#F8F3EA] text-xs sm:text-sm py-2.5 px-4 text-center">Freshly baked to order • Order on WhatsApp: <a href="${WA()}" target="_blank" rel="noopener" class="underline font-semibold text-[#E0B670]">${BAKERY.display}</a></div>
  <header class="sticky top-0 z-40 bg-bg/95 backdrop-blur-md border-b border-line">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
      <a href="index.html" class="flex items-center gap-3 min-w-0">
        <span class="w-10 h-10 rounded-2xl bg-accent text-white flex items-center justify-center font-serif font-bold text-lg shrink-0">DV</span>
        <span class="min-w-0"><span class="font-serif text-base sm:text-xl font-bold block leading-tight truncate">Dee Vina Cakes &amp; Pastries</span><span class="text-[10px] uppercase tracking-[0.18em] text-muted font-medium block truncate">Artisan Bakehouse</span></span>
      </a>
      <nav class="hidden lg:flex items-center gap-1">${links}</nav>
      <div class="flex items-center gap-2 shrink-0">
        <button onclick="toggleTheme()" aria-label="Toggle light and dark mode" class="w-10 h-10 rounded-full border border-line bg-card flex items-center justify-center hover:border-accent transition-colors">
          <svg class="w-5 h-5 dark:hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          <svg class="w-5 h-5 hidden dark:block text-gold" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>
        </button>
        <button onclick="toggleCart(true)" aria-label="Open Order Bag" class="inline-flex items-center gap-2 bg-ink text-bg px-4 py-2.5 rounded-full text-sm font-semibold active:scale-95 transition-transform">
          <span class="hidden sm:inline">Order Bag</span><span class="sm:hidden">Bag</span>
          <span id="cart-badge" class="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 text-xs font-bold bg-accent text-white rounded-full tabular-nums">0</span>
        </button>
        <button onclick="$('#mobile-nav').classList.toggle('hidden')" aria-label="Menu" class="lg:hidden p-2 rounded-xl hover:bg-soft"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg></button>
      </div>
    </div>
    <div id="mobile-nav" class="hidden lg:hidden px-4 pb-5 pt-1 border-t border-line bg-bg space-y-1">${mlinks}
      <a href="${WA()}" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 mt-3 px-4 py-3 rounded-xl font-semibold bg-wa-500 text-white">${WA_ICON}<span>Chat on WhatsApp</span></a></div>
  </header>`;

  const footer = `
  <footer class="bg-[#2A1D18] text-[#EFE6D5] pt-16 pb-10 mt-0">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#574037]">
        <div><span class="font-serif text-2xl font-bold text-white block">Dee Vina Cakes and Pastries</span>
          <p class="text-sm text-[#E2D3B8]/80 leading-relaxed my-4">Fresh Nigerian pastries and soft no-fondant cakes, baked to order.</p>
          <a href="${WA()}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-wa-500 hover:bg-wa-600 text-white text-xs font-bold px-4 py-2.5 rounded-full">${WA_ICON}<span>${BAKERY.display}</span></a></div>
        <div><h4 class="font-serif text-lg font-bold text-white mb-4">Hours</h4><p class="text-sm text-[#E2D3B8]/90 leading-relaxed">Monday – Saturday:<br>8:30 AM – 6:30 PM<br><br>Sunday (Pre-booked Pickups):<br>12:00 PM – 5:00 PM</p></div>
        <div><h4 class="font-serif text-lg font-bold text-white mb-4">Explore</h4><ul class="space-y-2 text-sm text-[#E2D3B8]/90">${NAV.map(([h, t]) => `<li><a href="${h}" class="hover:text-[#E0B670]">${t}</a></li>`).join('')}</ul></div>
        <div><h4 class="font-serif text-lg font-bold text-white mb-4">Good to Know</h4><p class="text-xs text-[#E2D3B8]/75 leading-relaxed">Everything is baked fresh after order confirmation. Please tell us about any nut or dairy allergies when you order.</p></div>
      </div>
      <div class="pt-8 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#E2D3B8]/60"><p>© 2026 Dee Vina Cakes and Pastries. All rights reserved.</p><p>WhatsApp Orders: ${BAKERY.display}</p></div>
    </div>
  </footer>`;

  const overlays = `
  <a href="${WA('Hello Dee Vina Cakes and Pastries! I would like to order.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" class="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 bg-wa-500 hover:bg-wa-600 text-white px-4 py-3 rounded-full shadow-xl hover:scale-105 transition-transform">${WA_ICON}<span class="text-xs sm:text-sm font-bold">Order on WhatsApp</span></a>
  <div id="toast" class="fixed bottom-6 right-6 z-[60] transform translate-y-24 opacity-0 pointer-events-none transition-all duration-300"><div class="bg-ink text-bg px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 max-w-sm"><span class="w-7 h-7 rounded-full bg-sage text-white flex items-center justify-center text-sm shrink-0">✓</span><div class="min-w-0 text-sm"><p id="toast-title" class="font-bold"></p><p id="toast-sub" class="text-xs opacity-70 truncate max-w-[220px]"></p></div></div></div>
  <div id="cart-backdrop" onclick="toggleCart(false)" class="fixed inset-0 bg-black/50 z-50 hidden opacity-0 transition-opacity duration-300"></div>
  <aside id="cart-drawer" class="fixed top-0 right-0 h-full w-full max-w-md bg-bg shadow-2xl z-50 translate-x-full transition-transform duration-300 flex flex-col">
    <div class="px-6 py-5 bg-card border-b border-line flex items-center justify-between"><div><h3 class="font-serif text-2xl font-bold">Your Dee Vina Order</h3><p class="text-xs text-muted">Review items &amp; send to WhatsApp</p></div><button onclick="toggleCart(false)" aria-label="Close" class="p-2 rounded-full hover:bg-soft"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg></button></div>
    <div class="flex-1 overflow-y-auto p-6 space-y-6">
      <div id="cart-items" class="space-y-3.5"></div>
      <form id="checkout-form" onsubmit="submitOrder(event)" class="hidden space-y-5 pt-4 border-t border-line">
        <h4 class="font-serif text-lg font-bold">Delivery &amp; Contact Details</h4>
        <div class="grid grid-cols-2 gap-2.5">
          <label class="cursor-pointer"><input type="radio" name="fulfillment" value="pickup" checked onchange="renderCart()" class="peer sr-only"><div class="p-3 rounded-xl border border-line bg-card peer-checked:border-accent peer-checked:bg-accentSoft text-center"><span class="block text-sm font-bold">Kitchen Pickup</span><span class="block text-xs text-sage font-semibold">Free</span></div></label>
          <label class="cursor-pointer"><input type="radio" name="fulfillment" value="delivery" onchange="renderCart()" class="peer sr-only"><div class="p-3 rounded-xl border border-line bg-card peer-checked:border-accent peer-checked:bg-accentSoft text-center"><span class="block text-sm font-bold">Dispatch Delivery</span><span class="block text-xs text-muted font-semibold">+${fmt(BAKERY.deliveryFee)}</span></div></label>
        </div>
        <div><label for="order-date" class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Event / Pickup Date *</label><input type="date" id="order-date" required class="w-full px-3.5 py-2.5 rounded-xl border border-line text-sm"></div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div><label for="customer-name" class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Your Name *</label><input id="customer-name" required placeholder="e.g. Amaka Nwosu" class="w-full px-3.5 py-2.5 rounded-xl border border-line text-sm"></div>
          <div><label for="customer-phone" class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Phone / WhatsApp *</label><input type="tel" id="customer-phone" required placeholder="0803 000 0000" class="w-full px-3.5 py-2.5 rounded-xl border border-line text-sm"></div>
        </div>
        <div id="delivery-field" class="hidden"><label for="customer-address" class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Delivery Address *</label><input id="customer-address" placeholder="House number, street, landmark, area" class="w-full px-3.5 py-2.5 rounded-xl border border-line text-sm"></div>
        <div><label for="order-notes" class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Special Notes</label><textarea id="order-notes" rows="2" placeholder="Cake message, preferred time, flavor notes..." class="w-full px-3.5 py-2.5 rounded-xl border border-line text-sm"></textarea></div>
        <div class="bg-soft p-4 rounded-2xl space-y-2 text-sm">
          <div class="flex justify-between text-muted"><span>Subtotal</span><span id="cart-subtotal" class="font-semibold tabular-nums">₦0</span></div>
          <div class="flex justify-between text-muted"><span>Fulfillment</span><span id="cart-fulfil" class="font-semibold tabular-nums">Free Pickup</span></div>
          <div class="flex justify-between font-bold text-base pt-2 border-t border-line"><span>Estimated Total</span><span id="cart-total" class="text-lg text-accent tabular-nums">₦0</span></div>
        </div>
        <button type="submit" class="w-full py-4 rounded-full bg-wa-500 hover:bg-wa-600 text-white font-bold shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2.5">${WA_ICON}<span>Send Order via WhatsApp</span></button>
      </form>
    </div>
  </aside>
  <div id="receipt" class="fixed inset-0 z-[70] hidden items-center justify-center p-4 bg-black/60">
    <div class="bg-bg rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-line max-h-[92vh] overflow-y-auto">
      <div class="text-center mb-6"><span class="text-xs font-bold uppercase tracking-[0.2em] text-accent">Dee Vina Cakes and Pastries</span>
        <h3 class="font-serif text-3xl font-bold mt-1">Order Prepared, <span id="r-name"></span>!</h3>
        <p class="text-sm text-muted mt-2">Order <strong id="r-id" class="text-ink"></strong> was sent to WhatsApp (${BAKERY.display}). If WhatsApp didn't open, tap the green button.</p></div>
      <div class="bg-card rounded-2xl p-5 border border-line space-y-3 text-sm mb-6">
        <div class="flex justify-between gap-4"><span class="text-muted">Date:</span><span id="r-date" class="font-bold"></span></div>
        <div class="flex justify-between gap-4"><span class="text-muted">Method:</span><span id="r-method" class="font-bold"></span></div>
        <ul id="r-items" class="space-y-1.5 font-medium border-t border-line pt-3"></ul>
        <div class="flex justify-between font-bold text-base text-accent pt-2 border-t border-line"><span>Estimated Total:</span><span id="r-total" class="tabular-nums"></span></div>
      </div>
      <div class="space-y-2.5"><a id="r-link" href="#" target="_blank" rel="noopener" class="w-full py-3.5 rounded-full bg-wa-500 hover:bg-wa-600 text-white font-bold flex items-center justify-center">Open WhatsApp Chat Now</a>
        <button onclick="$('#receipt').classList.replace('flex','hidden')" class="w-full py-3 rounded-full bg-ink text-bg text-sm font-semibold">Back to Bakehouse</button></div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer + overlays);
  const d = $('#order-date'), t = new Date(); t.setDate(t.getDate() + 1);
  d.min = d.value = t.toISOString().split('T')[0];
  renderCart();
}

/* ================= PRODUCT CARDS (home + menu) ================= */
const sel = {}, cust = {};
PRODUCTS.forEach(p => { sel[p.id] = p.variants[0].id; if (p.unit) cust[p.id] = 1; });
let view = null;
function pick(p) {
  if (p.unit && sel[p.id] === 'custom') {
    const n = Math.max(1, cust[p.id] || 1);
    return { label: `${n} ${n === 1 ? 'pc' : 'pcs'}`, sub: `${fmt(p.unit)} ea`, price: p.unit * n, key: `${p.id}-c${n}` };
  }
  const v = p.variants.find(x => x.id === sel[p.id]) || p.variants[0];
  return { label: v.label, sub: v.sub, price: v.price, key: `${p.id}-${v.id}` };
}
function selV(pid, vid) { sel[pid] = vid; rerender(); }
function stepC(pid, d) { cust[pid] = Math.max(1, (cust[pid] || 1) + d); sel[pid] = 'custom'; rerender(); }
function setC(pid, val) { const n = parseInt(val, 10); cust[pid] = isNaN(n) || n < 1 ? 1 : n; sel[pid] = 'custom'; rerender(); }
function addProduct(pid) {
  const p = PRODUCTS.find(x => x.id === pid), s = pick(p);
  addToCart({ key: s.key, name: p.name, details: `${s.label} (${s.sub})`, price: s.price, qty: 1 });
}
function rerender() { if (view) renderProducts(view.id, view.list); }
function renderProducts(id, list) {
  view = { id, list };
  $('#' + id).innerHTML = list.map(p => {
    const s = pick(p), pastry = !!p.unit, custom = pastry && sel[p.id] === 'custom';
    return `
    <article class="bg-card rounded-3xl overflow-hidden card-shadow border border-line flex flex-col h-full group">
      <div class="relative aspect-[4/3] overflow-hidden bg-soft shrink-0">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/600x450/F7E7E2/3D2B24?text=${encodeURIComponent(p.name.split(' ').slice(0, 3).join('+'))}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <span class="absolute top-3.5 left-3.5 bg-card/95 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">${p.badge}</span>
      </div>
      <div class="p-5 sm:p-6 flex-1 flex flex-col">
        <div class="text-[11px] font-bold uppercase tracking-wider text-accent mb-1.5 truncate">${p.notes}</div>
        <h3 class="font-serif text-xl font-bold leading-snug mb-2 line-clamp-2 min-h-[3.2rem]">${p.name}</h3>
        <p class="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3 mb-4">${p.desc}</p>
        <div class="mt-auto pt-3 border-t border-line">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-muted block mb-2">${pastry ? 'Pack presets or custom pieces:' : 'Choose cake size:'}</span>
          <div class="grid grid-cols-3 gap-1.5 mb-2.5">${p.variants.map(v => `
            <button type="button" onclick="selV('${p.id}','${v.id}')" class="opt !p-1.5 !rounded-xl text-center min-h-[48px] flex flex-col items-center justify-center ${sel[p.id] === v.id ? 'on font-bold' : ''}"><span class="text-[11px] leading-tight whitespace-nowrap">${v.label}</span><span class="text-[10px] opacity-70 mt-0.5 leading-tight whitespace-nowrap">${v.sub}</span></button>`).join('')}</div>
          ${pastry ? `
          <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border mb-3.5 ${custom ? 'bg-accentSoft border-accent' : 'bg-soft border-line'}">
            <button type="button" onclick="sel['${p.id}']='custom';rerender()" class="text-[11px] font-semibold text-left truncate">Custom pcs (${fmt(p.unit)} ea)</button>
            <div class="inline-flex items-center bg-card rounded-full border border-line shrink-0">
              <button type="button" onclick="stepC('${p.id}',-1)" aria-label="Fewer" class="w-6 h-6 text-xs font-bold hover:text-accent">−</button>
              <input type="number" min="1" value="${Math.max(1, cust[p.id] || 1)}" aria-label="Pieces" onchange="setC('${p.id}',this.value)" class="w-10 text-center text-xs font-bold bg-transparent tabular-nums">
              <button type="button" onclick="stepC('${p.id}',1)" aria-label="More" class="w-6 h-6 text-xs font-bold hover:text-accent">+</button>
            </div></div>` : '<div class="mb-1.5"></div>'}
          <div class="flex items-center justify-between gap-2.5 pt-3 border-t border-line">
            <div><span class="text-[10px] uppercase tracking-wider text-muted block">Price</span><span class="font-serif text-xl font-bold tabular-nums whitespace-nowrap block">${fmt(s.price)}</span></div>
            <button onclick="addProduct('${p.id}')" class="py-2.5 px-5 rounded-full bg-ink text-bg hover:bg-accent hover:text-white text-sm font-semibold transition-colors active:scale-95 shrink-0">Add to Bag</button>
          </div>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* ================= PAGE: HOME ================= */
function initHome() { renderProducts('featured', [PRODUCTS[0], PRODUCTS[2], PRODUCTS[4]]); }

/* ================= PAGE: MENU ================= */
let menuCat = 'All';
function initMenu() { drawMenu(); }
function setCat(c) { menuCat = c; drawMenu(); }
function drawMenu() {
  $('#tabs').innerHTML = ['All', 'Nigerian Pastries', 'Everyday Cakes (No Fondant)'].map(c =>
    `<button onclick="setCat('${c}')" class="px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${c === menuCat ? 'bg-ink text-bg' : 'bg-card border border-line hover:border-accent hover:text-accent'}">${c}</button>`).join('');
  renderProducts('grid', menuCat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === menuCat));
}

/* ================= PAGE: CAKE BUILDER ================= */
const bs = { size: BUILD.sizes[0], sponge: BUILD.sponges[0], filling: BUILD.fillings[0], style: BUILD.styles[0] };
const cakePrice = () => bs.size.price + (bs.sponge.premium ? bs.size.premium : 0);
function initCakes() {
  const g = (id, type, list, right) => $('#' + id).innerHTML = list.map(o => `
    <button type="button" id="o-${o.id}" onclick="chooseOpt('${type}','${o.id}')" class="opt ${type === 'sponge' ? 'flex items-center gap-3' : ''}">
      ${type === 'sponge' ? `<span class="w-6 h-6 rounded-full border border-ink/20 shrink-0" style="background:${o.color}"></span>` : ''}
      <span class="flex-1 min-w-0"><span class="flex justify-between items-baseline gap-2"><span class="text-sm font-bold">${o.name}</span><span class="text-xs font-semibold text-sage shrink-0">${right(o)}</span></span><span class="block text-xs text-muted mt-0.5">${o.sub}</span></span>
    </button>`).join('');
  g('b-sizes', 'size', BUILD.sizes, o => fmt(o.price));
  g('b-sponges', 'sponge', BUILD.sponges, o => o.premium ? 'Price by size' : 'Included');
  g('b-fillings', 'filling', BUILD.fillings, () => 'Included');
  g('b-styles', 'style', BUILD.styles, () => 'Included');
  drawBuilder();
}
function chooseOpt(type, id) { bs[type] = BUILD[type + (type === 'style' ? 's' : type === 'size' ? 's' : 's')].find(o => o.id === id); drawBuilder(); }
function drawBuilder() {
  document.querySelectorAll('.opt[id^="o-"]').forEach(b => b.classList.remove('on'));
  Object.values(bs).forEach(o => $('#o-' + o.id).classList.add('on'));
  const msg = $('#b-msg').value.trim(), pal = $('#b-pal').value;
  $('#s-size').textContent = `${bs.size.name} (${bs.size.sub})`;
  $('#s-sponge').textContent = bs.sponge.name; $('#s-filling').textContent = bs.filling.name; $('#s-style').textContent = bs.style.name;
  $('#s-pal').textContent = `Cream color: ${pal} • No Fondant`;
  $('#s-msg-row').classList.toggle('hidden', !msg); $('#s-msg-row').classList.toggle('flex', !!msg); $('#s-msg').textContent = msg ? `"${msg}"` : '';
  ['sp1', 'sp2', 'sp3'].forEach(i => $('#' + i).setAttribute('fill', bs.sponge.color));
  $('#drip').style.display = bs.style.id === 'drip' ? 'block' : 'none';
  $('#b-price').textContent = fmt(cakePrice());
}
function addCake() {
  const msg = $('#b-msg').value.trim(), pal = $('#b-pal').value;
  addToCart({ key: 'custom-' + Date.now(), name: `Custom ${bs.sponge.name} (No Fondant)`, qty: 1, price: cakePrice(),
    details: `${bs.size.name} • ${bs.filling.name} • ${bs.style.name} • ${pal}${msg ? ` • Message: "${msg}"` : ''}` }, true);
  toast('Cake Added to Order!', `${bs.size.name} (${fmt(cakePrice())})`); toggleCart(true);
}

/* ================= PAGE: PASTRY CALCULATOR ================= */
const CALC = [
  { id: 'puff', name: 'Puff Puff', price: 100, step: 10 },
  { id: 'donut', name: 'Doughnuts', price: 250, step: 1 },
  { id: 'pie', name: 'Meat Pies', price: 700, step: 1 },
  { id: 'cup', name: 'Cupcakes', price: 700, step: 1 }];
const PLANS = { light: { puff: 4, donut: 1, pie: 0, cup: 0 }, party: { puff: 5, donut: 1, pie: 1, cup: 1 }, full: { puff: 6, donut: 2, pie: 2, cup: 1 } };
const calc = { q: { puff: 0, donut: 0, pie: 0, cup: 0 } };
function initCalc() {
  $('#calc-rows').innerHTML = CALC.map(c => `
    <div class="flex flex-wrap items-center justify-between gap-3 bg-card border border-line rounded-2xl p-4">
      <div class="min-w-[9rem]"><h4 class="font-serif font-bold text-lg">${c.name}</h4><p class="text-xs text-muted tabular-nums">${fmt(c.price)} each</p></div>
      <div class="inline-flex items-center rounded-full border border-line bg-soft">
        <button type="button" onclick="calcStep('${c.id}',-${c.step})" aria-label="Fewer ${c.name}" class="w-10 h-10 font-bold text-lg hover:text-accent">−</button>
        <input id="q-${c.id}" type="number" min="0" value="0" oninput="calcSet('${c.id}',this.value)" aria-label="${c.name} quantity" class="w-16 text-center font-bold bg-transparent tabular-nums">
        <button type="button" onclick="calcStep('${c.id}',${c.step})" aria-label="More ${c.name}" class="w-10 h-10 font-bold text-lg hover:text-accent">+</button>
      </div>
      <div class="text-right min-w-[5.5rem]"><span class="text-[10px] uppercase tracking-wider text-muted block">Line total</span><span id="l-${c.id}" class="font-serif text-lg font-bold tabular-nums">₦0</span></div>
    </div>`).join('');
  calcUpdate();
}
function calcSet(id, v) { const n = parseInt(v, 10); calc.q[id] = isNaN(n) || n < 0 ? 0 : n; calcUpdate(); }
function calcStep(id, d) { calc.q[id] = Math.max(0, (calc.q[id] || 0) + d); $('#q-' + id).value = calc.q[id]; calcUpdate(); }
function calcPlan(kind) {
  const guests = Math.max(1, parseInt($('#guests').value, 10) || 1);
  CALC.forEach(c => { calc.q[c.id] = Math.ceil(guests * PLANS[kind][c.id]); $('#q-' + c.id).value = calc.q[c.id]; });
  document.querySelectorAll('[data-plan]').forEach(b => b.classList.toggle('on', b.dataset.plan === kind));
  calcUpdate();
}
function calcReset() { CALC.forEach(c => { calc.q[c.id] = 0; $('#q-' + c.id).value = 0; }); document.querySelectorAll('[data-plan]').forEach(b => b.classList.remove('on')); calcUpdate(); }
function calcTotals() {
  const sub = CALC.reduce((s, c) => s + c.price * (calc.q[c.id] || 0), 0);
  const pcs = CALC.reduce((s, c) => s + (calc.q[c.id] || 0), 0);
  const del = $('#c-delivery').checked ? BAKERY.deliveryFee : 0;
  return { sub, pcs, del, total: sub + del };
}
function calcUpdate() {
  CALC.forEach(c => $('#l-' + c.id).textContent = fmt(c.price * (calc.q[c.id] || 0)));
  const t = calcTotals(), guests = Math.max(0, parseInt($('#guests').value, 10) || 0);
  $('#c-pcs').textContent = t.pcs; $('#c-sub').textContent = fmt(t.sub);
  $('#c-del').textContent = t.del ? fmt(t.del) : 'Free Pickup'; $('#c-total').textContent = fmt(t.total);
  $('#c-pp').textContent = guests && t.sub ? fmt(Math.round(t.total / guests)) + ' per guest' : '';
  const lines = CALC.filter(c => calc.q[c.id] > 0).map(c => `• ${calc.q[c.id]} × ${c.name} = ${fmt(c.price * calc.q[c.id])}`);
  const msg = `Hello Dee Vina! Please quote me for:\n${lines.join('\n')}\nSubtotal: ${fmt(t.sub)}${t.del ? `\nDelivery: ${fmt(t.del)}` : ''}\nEstimated total: ${fmt(t.total)}${guests ? `\nGuests: ${guests}` : ''}`;
  const wa = $('#c-wa'); wa.href = t.pcs ? WA(msg) : '#'; wa.classList.toggle('opacity-50', !t.pcs); wa.classList.toggle('pointer-events-none', !t.pcs);
  $('#c-add').disabled = !t.pcs; $('#c-add').classList.toggle('opacity-50', !t.pcs);
}
function calcAdd() {
  cart = cart.filter(c => !c.key.startsWith('calc-'));
  CALC.filter(c => calc.q[c.id] > 0).forEach(c => addToCart({ key: 'calc-' + c.id, name: c.name, details: `${calc.q[c.id]} pcs × ${fmt(c.price)} (Pastry Calculator)`, price: c.price * calc.q[c.id], qty: 1 }, true));
  toast('Calculator order added', `${calcTotals().pcs} pastries • ${fmt(calcTotals().sub)}`); toggleCart(true);
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  mountShell(page);
  ({ home: initHome, menu: initMenu, cakes: initCakes, calc: initCalc })[page]?.();
});
