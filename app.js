/* MIESHERK storefront interactions */
(function () {
  'use strict';

  var IMG = 'assets/img/';
  var PRODUCTS = {
    pro13: {
      name: 'iPad Pro 13″ Heavy-Duty',
      short: 'iPad Pro 13″',
      price: 7.20, moq: 10,
      img: IMG + 'products/ipad-pro-13.jpg',
      desc: 'Three-layer protection with a 360° kickstand and hand strap. Our best-selling mold for field crews, retail kiosks and classrooms.',
      specs: [['Compatibility', 'iPad Pro 13″ M4 / M5'], ['Materials', 'PC + TPU + shock silicone'], ['Colors', '6 stock · Pantone custom'], ['Testing', 'MIL-STD-810H · RoHS · REACH']]
    },
    pro11: {
      name: 'iPad Pro 11″ / Air 11″ Rugged',
      short: 'iPad Pro 11″',
      price: 6.50, moq: 10,
      img: IMG + 'products/ipad-pro-11.jpg',
      desc: 'Slimmer rugged shell with a foldable metal kickstand and silicone bumper, sized for iPad Pro 11″ and iPad Air 11″.',
      specs: [['Compatibility', 'iPad Pro 11″ · iPad Air 11″'], ['Materials', 'PC + TPU'], ['Colors', '5 stock'], ['Testing', 'MIL-STD-810H']]
    },
    'galaxy-s8': {
      name: 'Galaxy Tab S8+ / S7+ Strap',
      short: 'Galaxy Tab S8+',
      price: 8.00, moq: 10,
      img: IMG + 'products/galaxy-tab-s8.jpg',
      desc: 'Rugged Galaxy Tab case with a detachable, adjustable shoulder strap and rotating grip — built for field service and healthcare rounds.',
      specs: [['Compatibility', 'Galaxy Tab S8+ / S7+'], ['Materials', 'PC + TPU + fabric strap'], ['Colors', '3 stock'], ['Testing', 'MIL-STD-810H']]
    },
    macbook: {
      name: 'MacBook Air 15.3″ Clear',
      short: 'MacBook Air 15.3″',
      price: 7.00, moq: 10,
      img: IMG + 'products/macbook-air-15.jpg',
      desc: 'Clear polycarbonate shell with an integrated foldable kickstand and anti-slip TPU feet. Retail-ready for education and enterprise.',
      specs: [['Compatibility', 'MacBook Air 15.3″'], ['Materials', 'Polycarbonate + TPU feet'], ['Colors', 'Clear · smoke'], ['Testing', '1.2 m drop']]
    },
    air11: {
      name: 'iPad Air 11″ Rotating Grip',
      short: 'iPad Air 11″',
      price: 7.30, moq: 10,
      img: IMG + 'products/ipad-air-11.jpg',
      desc: '360° rotating hand strap and stand in one. Silicone bumper absorbs corner impacts while the PC back keeps the profile slim.',
      specs: [['Compatibility', 'iPad Air 11″ (M2/M3/2026)'], ['Materials', 'PC + silicone'], ['Colors', '4 stock'], ['Testing', 'MIL-STD-810H']]
    },
    'galaxy-s10': {
      name: 'Galaxy Tab S10 FE+ 13.1″',
      short: 'Galaxy Tab S10 FE+',
      price: 7.80, moq: 10,
      img: IMG + 'products/galaxy-tab-s10.jpg',
      desc: 'Heavy-duty shell for the 13.1″ Galaxy Tab S10 FE+ with rotating kickstand, hand strap and a raised camera bezel.',
      specs: [['Compatibility', 'Galaxy Tab S10 FE+ 13.1″'], ['Materials', 'PC + TPU'], ['Colors', '3 stock'], ['Testing', 'MIL-STD-810H']]
    },
    lenovo: {
      name: 'Lenovo Tab M11 / K11 Rugged',
      short: 'Lenovo Tab M11',
      price: 5.30, moq: 10,
      img: IMG + 'products/lenovo-tab-m11.jpg',
      desc: 'Value-engineered rugged case with a 360° rotating ring grip and fold-flat kickstand for education deployments.',
      specs: [['Compatibility', 'Lenovo Tab M11 / K11'], ['Materials', 'PC + TPU'], ['Colors', '2 stock'], ['Testing', '1.5 m drop']]
    },
    led: {
      name: 'iPad 10th Gen LED Marquee',
      short: 'iPad 10th LED',
      price: 21.80, moq: 500,
      img: IMG + 'products/ipad-10-led.jpg',
      desc: 'Patented LED light-strip case with programmable lighting modes. A shelf-differentiator for gaming and youth retail. Patent ZL201930153632.5.',
      specs: [['Compatibility', 'iPad 10th Gen 10.9″'], ['Materials', 'PC + TPU + LED module'], ['MOQ', '500 pcs'], ['Certification', 'Patent ZL201930153632.5']]
    }
  };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var body = document.body;

  /* ---------------- header ---------------- */
  var header = $('#siteHeader');
  var lastScroll = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    lastScroll = y;
  }, { passive: true });

  /* ---------------- mega menu ---------------- */
  var productsBtn = $('#productsBtn');
  var megaMenu = $('#megaMenu');
  var megaOpen = false;

  function setMega(open) {
    megaOpen = open;
    productsBtn.setAttribute('aria-expanded', String(open));
    megaMenu.hidden = !open;
  }
  productsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setMega(!megaOpen);
  });
  document.addEventListener('click', function (e) {
    if (megaOpen && !megaMenu.contains(e.target) && !productsBtn.contains(e.target)) setMega(false);
  });
  megaMenu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMega(false);
  });

  /* ---------------- overlay helpers ---------------- */
  function lockScroll(lock) { body.classList.toggle('no-scroll', lock); }
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- mobile nav ---------------- */
  var menuBtn = $('#menuBtn');
  var mobileNav = $('#mobileNav');
  var menuClose = $('#menuClose');
  var scrim = $('#scrim');

  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) { mobileNav.hidden = false; scrim.hidden = false; requestAnimationFrame(function () { mobileNav.classList.add('is-open'); scrim.classList.add('is-open'); }); lockScroll(true); menuClose.focus(); }
    else { mobileNav.classList.remove('is-open'); scrim.classList.remove('is-open'); lockScroll(false); setTimeout(function () { mobileNav.hidden = true; scrim.hidden = true; }, 320); menuBtn.focus(); }
  }
  menuBtn.addEventListener('click', function () { setMenu(true); });
  menuClose.addEventListener('click', function () { setMenu(false); });
  scrim.addEventListener('click', function () { setMenu(false); });
  $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------------- search ---------------- */
  var searchBtn = $('#searchBtn');
  var searchPanel = $('#searchPanel');
  var searchInput = $('#searchInput');
  var searchResults = $('#searchResults');
  var searchClose = $('#searchClose');

  function openSearch() {
    searchPanel.hidden = false; lockScroll(true);
    setTimeout(function () { searchInput.focus(); }, 30);
  }
  function closeSearch() {
    searchPanel.hidden = true; lockScroll(false); searchBtn.focus();
  }
  searchBtn.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);

  $$('.search-suggest button').forEach(function (b) {
    b.addEventListener('click', function () {
      searchInput.value = b.dataset.q;
      runSearch(b.dataset.q);
      searchInput.focus();
    });
  });

  function runSearch(q) {
    q = (q || '').trim().toLowerCase();
    searchResults.innerHTML = '';
    if (!q) return;
    var hits = Object.keys(PRODUCTS).filter(function (id) {
      var p = PRODUCTS[id];
      return (p.name + ' ' + p.desc + ' ' + p.specs.map(function (s) { return s.join(' '); }).join(' ')).toLowerCase().indexOf(q) > -1;
    });
    if (!hits.length) {
      searchResults.innerHTML = '<p class="search-empty">No match for “' + escapeHtml(q) + '”. Try “iPad”, “Galaxy” or “strap”.</p>';
      return;
    }
    hits.forEach(function (id) {
      var p = PRODUCTS[id];
      var btn = document.createElement('button');
      btn.className = 'search-item';
      btn.innerHTML = '<img src="' + p.img + '" alt=""><span><strong>' + p.name + '</strong><span>From $' + p.price.toFixed(2) + ' · MOQ ' + p.moq + '</span></span>';
      btn.addEventListener('click', function () { closeSearch(); openQuick(id); });
      searchResults.appendChild(btn);
    });
  }
  searchInput.addEventListener('input', function (e) { runSearch(e.target.value); });
  searchPanel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
    trapFocus(searchPanel, e);
  });

  function escapeHtml(s) { return s.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------------- hero slider ---------------- */
  var slides = $$('.hero-slide');
  var dots = $$('.hero-dot');
  var heroIndex = 0;
  var heroTimer = null;
  var heroCount = $('#heroCount');

  function goHero(i) {
    heroIndex = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      var on = k === heroIndex;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', String(!on));
    });
    dots.forEach(function (d, k) {
      d.classList.toggle('is-active', k === heroIndex);
      d.setAttribute('aria-selected', String(k === heroIndex));
    });
    heroCount.textContent = '0' + (heroIndex + 1) + ' / 0' + slides.length;
  }
  function startHero() { stopHero(); heroTimer = setInterval(function () { goHero(heroIndex + 1); }, 8000); }
  function stopHero() { if (heroTimer) clearInterval(heroTimer); }

  $('#heroNext').addEventListener('click', function () { goHero(heroIndex + 1); startHero(); });
  $('#heroPrev').addEventListener('click', function () { goHero(heroIndex - 1); startHero(); });
  dots.forEach(function (d) { d.addEventListener('click', function () { goHero(Number(d.dataset.index)); startHero(); }); });
  var hero = $('.hero');
  hero.addEventListener('mouseenter', stopHero);
  hero.addEventListener('mouseleave', startHero);
  hero.addEventListener('focusin', stopHero);
  hero.addEventListener('focusout', startHero);
  hero.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { goHero(heroIndex + 1); startHero(); }
    if (e.key === 'ArrowLeft') { goHero(heroIndex - 1); startHero(); }
  });
  var touchX = null;
  hero.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 46) { goHero(heroIndex + (dx < 0 ? 1 : -1)); startHero(); }
    touchX = null;
  }, { passive: true });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) startHero();

  /* ---------------- explore tabs ---------------- */
  var tabs = $$('.tab');
  var cards = $$('.product-card');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
      var f = tab.dataset.filter;
      cards.forEach(function (c) {
        var show = c.dataset.cats.split(' ').indexOf(f) > -1;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------------- quick view ---------------- */
  var quickModal = $('#quickModal');
  var quickImg = $('#quickImg');
  var quickTitle = $('#quickTitle');
  var quickPrice = $('#quickPrice');
  var quickDesc = $('#quickDesc');
  var quickSpecs = $('#quickSpecs');
  var quickEyebrow = $('#quickEyebrow');
  var quickAdd = $('#quickAdd');
  var currentQuick = null;
  var lastFocused = null;

  function openQuick(id) {
    var p = PRODUCTS[id];
    if (!p) return;
    currentQuick = id;
    lastFocused = document.activeElement;
    quickImg.src = p.img; quickImg.alt = p.name;
    quickTitle.textContent = p.name;
    quickEyebrow.textContent = 'Miesherk · ' + (p.moq >= 500 ? 'Licensed series' : 'Rugged series');
    quickPrice.textContent = 'From $' + p.price.toFixed(2) + ' · MOQ ' + p.moq;
    quickDesc.textContent = p.desc;
    quickSpecs.innerHTML = p.specs.map(function (s) { return '<li><strong>' + s[0] + '</strong><span>' + s[1] + '</span></li>'; }).join('');
    quickModal.hidden = false; lockScroll(true);
    $('#quickClose').focus();
  }
  function closeQuick() {
    quickModal.hidden = true; lockScroll(false);
    if (lastFocused) lastFocused.focus();
  }
  $$('[data-quick]').forEach(function (b) { b.addEventListener('click', function () { openQuick(b.dataset.quick); }); });
  $('#quickClose').addEventListener('click', closeQuick);
  quickModal.addEventListener('click', function (e) { if (e.target === quickModal) closeQuick(); });
  quickModal.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeQuick(); trapFocus(quickModal, e); });
  quickAdd.addEventListener('click', function () {
    if (currentQuick) addItem(currentQuick, PRODUCTS[currentQuick].moq);
    closeQuick();
  });

  /* ---------------- inquiry drawer ---------------- */
  var KEY = 'miesherk_rfq_v1';
  var drawer = $('#inquiryDrawer');
  var drawerBody = $('#drawerBody');
  var bagCount = $('#bagCount');
  var inquiryBtn = $('#inquiryBtn');
  var drawerClose = $('#drawerClose');

  function loadCart() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function saveCart(cart) {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  var cart = loadCart();

  function renderCart() {
    drawerBody.innerHTML = '';
    var count = cart.reduce(function (n, i) { return n + i.qty; }, 0);
    bagCount.hidden = !cart.length;
    bagCount.textContent = cart.length;
    $('#sendRfq').disabled = !cart.length;
    $('#sendRfq').style.opacity = cart.length ? '1' : '.45';
    if (!cart.length) {
      drawerBody.innerHTML = '<div class="cart-empty"><strong>Nothing here yet</strong>Add a case from the catalog and we’ll turn it into a quote.</div>';
      return;
    }
    cart.forEach(function (item, idx) {
      var p = PRODUCTS[item.id];
      var el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML =
        '<img src="' + p.img + '" alt="">' +
        '<div><h4>' + p.name + '</h4><p>' + item.color + ' · $' + p.price.toFixed(2) + ' / pc</p>' +
        '<div class="qty"><button class="qty-btn" data-act="minus" aria-label="Decrease">−</button>' +
        '<input type="number" value="' + item.qty + '" min="' + p.moq + '" step="10" aria-label="Quantity for ' + p.name + '">' +
        '<button class="qty-btn" data-act="plus" aria-label="Increase">+</button></div></div>' +
        '<div><button class="cart-remove" data-act="remove">Remove</button></div>';
      el.querySelector('[data-act="minus"]').addEventListener('click', function () { changeQty(idx, -10); });
      el.querySelector('[data-act="plus"]').addEventListener('click', function () { changeQty(idx, 10); });
      el.querySelector('[data-act="remove"]').addEventListener('click', function () { cart.splice(idx, 1); saveCart(cart); renderCart(); });
      el.querySelector('input').addEventListener('change', function (e) {
        var v = Math.max(p.moq, parseInt(e.target.value, 10) || p.moq);
        cart[idx].qty = v; saveCart(cart); renderCart();
      });
      drawerBody.appendChild(el);
    });
  }
  function changeQty(idx, delta) {
    var p = PRODUCTS[cart[idx].id];
    cart[idx].qty = Math.max(p.moq, cart[idx].qty + delta);
    saveCart(cart); renderCart();
  }
  function addItem(id, qty, color) {
    var p = PRODUCTS[id];
    var existing = cart.filter(function (i) { return i.id === id; })[0];
    if (existing) existing.qty += qty;
    else cart.push({ id: id, qty: qty, color: color || 'Black' });
    saveCart(cart); renderCart(); showToast(p.short + ' added to inquiry');
    saveCart(cart);
  }
  function setDrawer(open) {
    if (open) { drawer.hidden = false; requestAnimationFrame(function () { drawer.classList.add('is-open'); }); lockScroll(true); drawerClose.focus(); renderCart(); }
    else { drawer.classList.remove('is-open'); lockScroll(false); setTimeout(function () { drawer.hidden = true; }, 340); inquiryBtn.focus(); }
  }
  inquiryBtn.addEventListener('click', function () { setDrawer(true); });
  drawerClose.addEventListener('click', function () { setDrawer(false); });
  drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); trapFocus(drawer, e); });

  /* spotlight add */
  var selectedColor = 'Black';
  $$('.color-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.color-chip').forEach(function (c) { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
      chip.classList.add('is-active'); chip.setAttribute('aria-pressed', 'true');
      selectedColor = chip.getAttribute('aria-label');
    });
  });
  var qtyInput = $('#qtyInput');
  function clampQty() {
    var v = parseInt(qtyInput.value, 10) || 10;
    if (v < 10) v = 10;
    qtyInput.value = Math.ceil(v / 10) * 10;
  }
  $('#qtyMinus').addEventListener('click', function () { qtyInput.value = Math.max(10, (parseInt(qtyInput.value, 10) || 10) - 10); });
  $('#qtyPlus').addEventListener('click', function () { qtyInput.value = (parseInt(qtyInput.value, 10) || 10) + 10; });
  qtyInput.addEventListener('change', clampQty);
  $('#addInquiry').addEventListener('click', function () {
    clampQty();
    addItem('pro13', parseInt(qtyInput.value, 10), selectedColor);
    setDrawer(true);
  });

  /* spotlight thumbs */
  var spotImage = $('#spotImage');
  $$('.spot-thumb').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.spot-thumb').forEach(function (x) { x.classList.remove('is-active'); });
      t.classList.add('is-active');
      spotImage.src = t.dataset.src;
      spotImage.alt = t.dataset.alt;
    });
  });

  /* send RFQ */
  $('#sendRfq').addEventListener('click', function () {
    if (!cart.length) return;
    var lines = cart.map(function (i) {
      var p = PRODUCTS[i.id];
      return '- ' + p.name + ' | ' + i.color + ' | ' + i.qty + ' pcs | $' + (p.price * i.qty).toFixed(2);
    });
    var total = cart.reduce(function (n, i) { return n + PRODUCTS[i.id].price * i.qty; }, 0);
    var subject = 'RFQ — Miesherk wholesale (' + cart.length + ' item' + (cart.length > 1 ? 's' : '') + ')';
    var bodyText = 'Hello Miesherk sales team,\n\nPlease quote the following:\n\n' + lines.join('\n') +
      '\n\nEstimated stock-color total: $' + total.toFixed(2) +
      '\n\nCompany:\nContact:\nCountry:\nTarget market:\nDelivery terms (FOB / DDP):\n\nThank you.';
    window.location.href = 'mailto:miesherkcase@hotmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
    $('#drawerHint').textContent = 'Your email app should open with the RFQ. If not, write to miesherkcase@hotmail.com.';
  });

  /* toast */
  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  /* counters */
  var counters = $$('.num');
  var counted = false;
  function animateCounters() {
    if (counted) return; counted = true;
    counters.forEach(function (el) {
      var target = parseInt(el.dataset.count, 10);
      var start = null, dur = 1400;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.round(target * eased);
        el.textContent = target >= 10000 ? val.toLocaleString('en-US') : String(val);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  var nums = $('.numbers');
  if ('IntersectionObserver' in window) {
    var nObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { animateCounters(); nObs.disconnect(); } });
    }, { threshold: 0.3 });
    nObs.observe(nums);
  } else { animateCounters(); }

  /* reveal */
  var revealSel = ['.explore-head', '.product-card', '.process-media', '.process-copy', '.numbers-inner', '.oem-media', '.oem-card', '.devices-head', '.device-tile', '.spotlight-media', '.spotlight-copy', '.lineup-head', '.lineup-card', '.reviews-head', '.review', '.markets-head', '.market', '.footer-brand'];
  var revealEls = [];
  revealSel.forEach(function (s) { $$(s).forEach(function (el) { revealEls.push(el); }); });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { rObs.observe(el); });
  }

  /* global esc */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!searchPanel.hidden) { closeSearch(); return; }
    if (!quickModal.hidden) return;
    if (!drawer.hidden) return;
    if (megaOpen) setMega(false);
  });

  renderCart();
})();
