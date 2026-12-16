/* Farm2Spice website script */
{
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const easeOutCubic = (t) => 1 - (1 - t) ** 3;
  const NS = 'http://www.w3.org/2000/svg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Content ---------- */
  const WHY = [
    ['100% Natural & Organic', 'No chemicals or pesticides - just pure, sustainably grown spices', 'M5 19c0-8 5-13 14-14-1 9-6 14-14 14z M5 19l7-7'],
    ['International Export Standards', 'Meeting global food safety and quality certification requirements', 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4'],
    ['Sustainable Farming Practices', 'Environmentally responsible cultivation methods for long-term sustainability', 'M12 21V11 M12 11c0-4 3-7 7-7 0 4-3 7-7 7z M12 14c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z'],
    ['Fair Trade & Community Support', 'Empowering local farmers with fair prices and sustainable partnerships', 'M7 11l4-4 3 3 5-5 M3 21h18 M5 21v-6 M10 21v-8 M15 21v-5 M20 21v-9'],
    ['Consistent Quality Supply', 'Reliable year-round production ensuring stable supply chains', 'M4 12a8 8 0 0114-5.3L20 9 M20 4v5h-5 M20 12a8 8 0 01-14 5.3L4 15 M4 20v-5h5'],
    ['Direct Farm-to-Market', 'Eliminating middlemen to ensure freshness and competitive pricing', 'M3 7h11v9H3z M14 10h4l3 3v3h-7 M7 19a2 2 0 100-4 2 2 0 000 4z M17 19a2 2 0 100-4 2 2 0 000 4z'],
    ['Women Farmer Empowerment', 'Supporting and training local women farmers in best agricultural practices', 'M12 12a4 4 0 100-8 4 4 0 000 8z M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7'],
    ['Traceability & Transparency', 'Complete supply chain visibility from seed to shipment', 'M11 18a7 7 0 100-14 7 7 0 000 14z M21 21l-5-5 M8 11h6 M11 8v6'],
  ];
  document.getElementById('whyCards').innerHTML = WHY.map(([t, d, p], i) =>
    `<article class="card rv" style="--i:${i % 4}"><span class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg></span><h3>${t}</h3><p>${d}</p></article>`).join('');

  const PRODUCTS = [
    { k: 'turmeric', tag: 'PREMIUM GRADE', name: 'Premium Turmeric', grade: 'Export Grade A+', desc: "High curcumin content turmeric (3-5%) grown in Ghana's rich soils using sustainable farming practices.", feats: ['High Curcumin (3-5%)', 'Vibrant Golden Color', 'Raw & Powder Forms'] },
    { k: 'ginger', tag: 'FRESH GRADE', name: 'Fresh Ginger', grade: 'Export Grade A', desc: 'Aromatic fresh ginger with high gingerol content, harvested at peak quality for optimal flavor and health benefits.', feats: ['Intense Aroma', 'High Gingerol Content', 'Multiple Forms'] },
    { k: 'chili', tag: 'PREMIUM HEAT', name: 'Chili Peppers', grade: 'Export Grade A', desc: 'Hand-picked chili peppers sun-dried to perfection, available as whole dried chilies or fine powder.', feats: ['Bold Heat & Flavor', 'Sun-Dried Process', '30K-50K Scoville'] },
  ];
  const pgrid = document.getElementById('pgrid');
  pgrid.innerHTML = PRODUCTS.map((p, i) => `<article class="prod rv" style="--i:${i}" data-k="${p.k}">
    <div class="ph"><img src="images/${p.k}-product.jpg" alt="${p.name}" loading="lazy" width="1200" height="800"><span class="glare"></span><span class="tag">${p.tag}</span></div>
    <div class="bd"><h3>${p.name}</h3><span class="grade">${p.grade}</span><p>${p.desc}</p><ul>${p.feats.map((f) => `<li>${f}</li>`).join('')}</ul>
    <div class="price">Export Price Range: <b>Coming soon...</b><br>(Bulk orders, FOB Ghana)</div>
    <div class="acts"><a class="btn btn--o" href="#products">Specifications</a><a class="btn btn--g" href="#contact" data-product="${p.k}">Get Quote</a></div></div></article>`).join('');

  /* ---------- Filters ---------- */
  const fbtns = [...document.querySelectorAll('.filters button')];
  const pill = document.querySelector('.filters .pill');
  const placePill = (b) => { pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; };
  fbtns.forEach((b) => b.addEventListener('click', () => {
    fbtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    placePill(b);
    const f = b.dataset.f;
    pgrid.querySelectorAll('.prod').forEach((c) => {
      const show = f === 'all' || c.dataset.k === f;
      c.classList.toggle('hide', !show);
      if (show) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
    });
  }));
  const pillInit = () => placePill(fbtns.find((b) => b.getAttribute('aria-pressed') === 'true'));
  pillInit(); addEventListener('resize', pillInit);
  document.fonts?.ready.then(pillInit);

  /* Get Quote preselects the product */
  pgrid.addEventListener('click', (e) => {
    const a = e.target.closest('[data-product]'); if (!a) return;
    const sel = document.getElementById('f-product');
    sel.value = { turmeric: 'Turmeric', ginger: 'Ginger', chili: 'Chili' }[a.dataset.product];
  });

  /* ---------- Sending forms ---------- */
  // Messages go to info@farm2spice.com through FormSubmit (formsubmit.co).
  // The very first message triggers a one-time "activate" email to that inbox.
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/info@farm2spice.com';
  async function sendForm(form, subject, data) {
    const btn = form.querySelector('button[type="submit"]');
    const note = form.querySelector('.sent');
    const label = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Sending...';
    note.classList.remove('show', 'err');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _template: 'table', _captcha: 'false' }),
      });
      if (!res.ok) throw new Error('send failed');
      note.textContent = 'Thank you. Your inquiry has been sent. We will reply within 24 hours.';
      form.reset();
    } catch (err) {
      note.textContent = 'Sorry, your message could not be sent. Please email us at info@farm2spice.com or WhatsApp +233 24 882 3237.';
      note.classList.add('err');
    }
    note.classList.add('show');
    btn.disabled = false; btn.innerHTML = label;
  }

  /* ---------- Form ---------- */
  document.getElementById('quote').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (!f.name.value.trim() || !f.email.value.includes('@')) { (f.name.value.trim() ? f.email : f.name).focus(); return; }
    if (f._honey && f._honey.value) return;
    sendForm(f, 'New export inquiry - farm2spice.com', {
      name: f.name.value.trim(), company: f.company.value.trim(), email: f.email.value.trim(), country: f.country.value.trim(),
      product: f.product.value, quantity_kg: f.qty.value, message: f.msg.value.trim(),
    });
  });

  /* ---------- Journey ---------- */
  const STEPS = [
    ['Grow', 'Grown on our farm and by partner farmers', 'Own-farm production on our 100-acre farm, plus 200+ partner farmers in the Ashanti Region.'],
    ['Harvest', 'Harvested at peak quality', 'Turmeric, ginger and chili are harvested by hand when they are ready.'],
    ['Clean & dry', 'Cleaned, sorted and dried', 'Every batch is washed, sorted and dried before processing.'],
    ['Mill & test', 'Milled and quality-checked', 'Processed into whole, sliced or powder forms and checked against our export specifications.'],
    ['Pack & ship', 'Packed for export', 'Packed for bulk orders and shipped FOB Ghana to buyers worldwide.'],
  ];
  const ICONS = [
    'M-18 16 H18 M-10 16 V-2 M-10 4 C-18 2 -20 -6 -18 -10 C-12 -8 -10 -2 -10 4 M2 16 V-12 M2 -4 C10 -6 14 -14 12 -18 C6 -16 2 -10 2 -4 M12 16 V2',
    'M-16 -2 H16 L12 16 H-12 Z M-10 -2 C-10 -14 10 -14 10 -2 M-6 6 H6',
    'M0 -7 A7 7 0 1 1 -0.1 -7 M0 -18 V-13 M0 13 V18 M-18 0 H-13 M13 0 H18 M-12.7 -12.7 L-9.2 -9.2 M9.2 9.2 L12.7 12.7 M-12.7 12.7 L-9.2 9.2 M9.2 -9.2 L12.7 -12.7',
    'M0 -16 A16 16 0 1 1 -0.1 -16 M0 -6 A6 6 0 1 1 -0.1 -6 M0 -16 V-6 M0 6 V16 M-16 0 H-6 M6 0 H16',
    'M-13 -8 L-9 -16 H9 L13 -8 V16 H-13 Z M-13 -8 H13 M-5 3 H5',
  ];
  const STAGE_IMG = ['farm-left.jpg', 'ginger-product.jpg', 'chili-product.jpg', 'turmeric-product.jpg', 'hero-spices.jpg'];
  const jbgImgs = [...document.querySelectorAll('.jbg img')];
  const jnum = document.getElementById('jnum');
  const curve = ([x0, y0], [x1, y1], v) => v
    ? `M${x0} ${y0} C${x0} ${y0 + 140} ${x1} ${y1 - 140} ${x1} ${y1}`
    : `M${x0} ${y0} C${x0 + 140} ${y0} ${x1 - 140} ${y1} ${x1} ${y1}`;
  function build(svg, nodes, v) {
    const legs = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      const d = curve(nodes[i], nodes[i + 1], v);
      const g = document.createElementNS(NS, 'path'); g.setAttribute('d', d); svg.querySelector('.ghost').appendChild(g);
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); p.setAttribute('pathLength', '1'); p.setAttribute('stroke-dasharray', '1 1'); p.setAttribute('stroke-dashoffset', '1');
      svg.querySelector('.legs').appendChild(p); legs.push(p);
    }
    const nodeEls = nodes.map(([x, y], i) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'node'); g.setAttribute('transform', `translate(${x} ${y}) scale(${v ? 1.6 : 1.3})`);
      const ly = v ? 5 : (i % 2 ? -70 : 82), lx = v ? (x < 300 ? 70 : -70) : 0, an = v ? (x < 300 ? 'start' : 'end') : 'middle';
      const cid = `nclip-${v ? 'p' : 'l'}-${i}`;
      g.innerHTML = `<circle class="pulse" r="48"/><circle class="disc" r="46"/><clipPath id="${cid}"><circle r="44"/></clipPath><image class="thumb" href="images/${STAGE_IMG[i]}" x="-44" y="-44" width="88" height="88" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})"/><circle class="rim" r="45"/><path class="ico" pathLength="1" d="${ICONS[i]}" transform="scale(1.35)"/><text x="${lx}" y="${ly}" text-anchor="${an}">${STEPS[i][0]}</text>`;
      svg.querySelector('.nodes').appendChild(g); return g;
    });
    return { legs, nodeEls, rider: svg.querySelector('.rider') };
  }
  const routes = [
    build(document.querySelector('.journey svg.landscape'), [[90, 330], [360, 150], [620, 360], [880, 150], [1110, 320]], false),
    build(document.querySelector('.journey svg.portrait'), [[170, 90], [430, 330], [170, 570], [430, 810], [300, 1040]], true),
  ];
  const journey = document.getElementById('journey');
  const bars = [...journey.querySelectorAll('.bars span')];
  const stepEl = journey.querySelector('.step');
  let cur = -1, lastP = -1;
  function setStep(i) {
    if (i === cur) return; cur = i;
    document.getElementById('stepNum').textContent = String(i + 1).padStart(2, '0');
    jbgImgs.forEach((im, k) => im.classList.toggle('on', k === i));
    document.querySelectorAll('.mframe img').forEach((im, k) => im.classList.toggle('on', k === i));
    document.querySelectorAll('.mthumbs img').forEach((im, k) => { im.classList.toggle('on', k === i); im.classList.toggle('done', k < i); });
    document.getElementById('mlabel').textContent = STEPS[i][0];
    jnum.textContent = String(i + 1).padStart(2, '0'); jnum.classList.remove('swap'); void jnum.offsetWidth; jnum.classList.add('swap');
    document.getElementById('stepTitle').textContent = STEPS[i][1];
    document.getElementById('stepBody').textContent = STEPS[i][2];
    stepEl.classList.remove('swap'); void stepEl.offsetWidth; stepEl.classList.add('swap');
    bars.forEach((b, j) => b.classList.toggle('on', j <= i));
    routes.forEach((r) => r.nodeEls.forEach((g, j) => g.classList.toggle('current', j === i)));
  }
  function drawJourney(vh) {
    const rect = journey.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) return;
    const p = clamp(-rect.top / Math.max(1, rect.height - vh));
    if (Math.abs(p - lastP) < 0.00005) return; lastP = p;
    const u = range(p, 0.08, 0.88) * 4;
    routes.forEach((r) => {
      const act = clamp(Math.floor(u), 0, 3);
      r.legs.forEach((path, i) => {
        const k = easeOutCubic(clamp(u - i));
        path.style.strokeDashoffset = String(1 - k);
        if (i === act) { const pt = path.getPointAtLength(path.getTotalLength() * k); r.rider.setAttribute('transform', `translate(${pt.x} ${pt.y})`); }
      });
      r.nodeEls.forEach((g, i) => g.classList.toggle('on', u >= i - 0.5));
    });
    setStep(clamp(Math.floor(u + 0.5), 0, 4));
  }

  /* ---------- Parallax ---------- */
  const pars = [...document.querySelectorAll('.par')].map((el) => ({ el, s: parseFloat(el.dataset.speed), host: el.closest('.art, .land') }));
  function drawPar(vh) {
    if (reduced) return;
    pars.forEach(({ el, s, host }) => {
      const r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const off = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around centre
      const y = (off * s * 60).toFixed(2); if (el instanceof SVGElement) el.setAttribute('transform', `translate(0 ${y})`); else el.style.transform = `translate3d(0, ${y}px, 0)`;
    });
  }

  /* ---------- Header, to-top ---------- */
  const nav = document.getElementById('nav');
  const totop = document.getElementById('totop');
  const ring = totop.querySelector('circle');
  const links = [...document.querySelectorAll('.menu a')];
  const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
  let lastY = -1;
  function drawChrome() {
    const y = scrollY; if (y === lastY) return; lastY = y;
    nav.classList.toggle('scrolled', y > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    totop.classList.toggle('show', y > innerHeight * 0.8);
    ring.style.strokeDashoffset = String(1 - clamp(y / max));
    let idx = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) idx = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === idx));
  }

  /* ---------- One loop ---------- */
  function loop() { const vh = innerHeight; drawJourney(vh); drawPar(vh); drawChrome(); requestAnimationFrame(loop); }
  jbgImgs.forEach((im) => { im.loading = 'eager'; });
  setStep(0); requestAnimationFrame(loop);

  /* ---------- Smooth anchor scrolling ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id === '#') { e.preventDefault(); return; }
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault(); nav.classList.remove('open');
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
  const burger = document.querySelector('.burger');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });

  /* ---------- Reveals + counters ---------- */
  function count(el) {
    const to = +el.dataset.count, from = +(el.dataset.from || 0), suf = el.dataset.suffix || '';
    if (reduced) { el.textContent = to + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => { const k = easeOutCubic(clamp((t - t0) / dur)); el.textContent = Math.round(from + (to - from) * k) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv .ic svg').forEach((svg) => svg.querySelectorAll('path, circle, rect').forEach((el) => el.setAttribute('pathLength', '1')));
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  /* ---------- Get in Touch button + quick quote ---------- */
  const fab = document.getElementById('fab'), fabBtn = document.getElementById('fabBtn');
  const setFab = (o) => { fab.classList.toggle('open', o); fabBtn.setAttribute('aria-expanded', String(o)); };
  fabBtn.addEventListener('click', () => setFab(!fab.classList.contains('open')));
  document.addEventListener('click', (e) => { if (!fab.contains(e.target)) setFab(false); });
  const qq = document.getElementById('qq');
  const openQQ = () => { setFab(false); qq.classList.add('open'); setTimeout(() => document.getElementById('qq-name').focus(), 50); };
  const closeQQ = () => { qq.classList.remove('open'); fabBtn.focus(); };
  document.getElementById('qqOpen').addEventListener('click', openQQ);
  document.getElementById('qqClose').addEventListener('click', closeQQ);
  qq.addEventListener('click', (e) => { if (e.target === qq) closeQQ(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (qq.classList.contains('open')) closeQQ(); else setFab(false); } });
  document.getElementById('qqForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('qq-name'), m = document.getElementById('qq-email');
    if (!n.value.trim()) { n.focus(); return; } if (!m.value.includes('@')) { m.focus(); return; }
    sendForm(e.target, 'Quick quote request - farm2spice.com', {
      name: n.value.trim(), email: m.value.trim(), product: document.getElementById('qq-product').value,
      quantity: document.getElementById('qq-qty').value, message: document.getElementById('qq-msg').value.trim(),
    });
  });

  /* ---------- Spice dust ---------- */
  const dust = document.getElementById('dust');
  if (dust && !reduced) {
    const ctx = dust.getContext('2d');
    const COLORS = ['255,193,7', '230,145,20', '198,40,40', '226,200,150', '255,215,0'];
    let W = 0, H = 0, parts = [], visible = true;
    const size = () => { const r = dust.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; dust.width = W * d; dust.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const spawn = (y) => ({ x: Math.random() * W, y: y ?? H + 10, r: 0.8 + Math.random() * 2.6, vy: 0.15 + Math.random() * 0.45, vx: -0.15 + Math.random() * 0.3, w: Math.random() * 6.28, c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.35 + Math.random() * 0.5 });
    size(); parts = Array.from({ length: 70 }, () => spawn(Math.random() * H));
    new ResizeObserver(size).observe(dust);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(dust);
    const tickDust = () => {
      if (visible && W) {
        ctx.clearRect(0, 0, W, H);
        for (const q of parts) {
          q.y -= q.vy; q.w += 0.02; q.x += q.vx + Math.sin(q.w) * 0.25;
          if (q.y < -10) Object.assign(q, spawn());
          const fade = Math.min(1, q.y / (H * 0.25), (H - q.y) / (H * 0.15) + 0.2);
          ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283);
          ctx.fillStyle = `rgba(${q.c},${(q.a * Math.max(0, fade)).toFixed(3)})`; ctx.fill();
        }
      }
      requestAnimationFrame(tickDust);
    };
    requestAnimationFrame(tickDust);
  }

  /* ---------- 3D tilt on product cards ---------- */
  if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    pgrid.querySelectorAll('.prod').forEach((card) => {
      const img = card.querySelector('.ph img');
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('tilting');
        card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) translateY(-8px)`;
        card.style.setProperty('--gx', `${(x + 0.5) * 100}%`); card.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
        img.style.translate = `${(-x * 14).toFixed(1)}px ${(-y * 10).toFixed(1)}px`;
      });
      card.addEventListener('pointerleave', () => { card.classList.remove('tilting'); card.style.transform = ''; img.style.translate = ''; });
    });
  }

  /* ---------- Entrance ---------- */
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add('loaded'), 60));
}
