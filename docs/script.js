/* =====================================================================
   Portfolio (final)
   To add a project, add one object to the PROJECTS list below.
   ===================================================================== */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const buzz = (ms = 6) => { try { if (navigator.vibrate && !reduce) navigator.vibrate(ms); } catch { /* ignore */ } };
  const EMAIL = 'chukwuamaka.nwachukwu@gmail.com';

  /* ---------------------------------------------------------------
     PROJECTS: edit or add here
     cat: 'apps' | 'electronics' | 'art'   type: 'image' | 'video'
     --------------------------------------------------------------- */
  const KINDS = {
    apps: { label: 'Application', dot: '#38a8ff', icon: 'fas fa-code' },
    electronics: { label: 'Electronics', dot: '#67e8f9', icon: 'fas fa-microchip' },
    art: { label: 'Art', dot: '#9fc4ff', icon: 'fas fa-paint-brush' },
  };

  const PROJECTS = [
    {
      cat: 'apps', type: 'image', title: 'CANLight Clothing',
      media: './images/CANLIght_Clothing.png',
      desc: 'A modern e-commerce platform showcasing a stylish clothing brand with authentication, category browsing, and responsive design. Inspired by the Zero to Mastery capstone project, it has been customized with unique branding, UI themes, and features to fit my vision. Built with React.js and Firebase.',
      tags: ['React.js', 'Firebase', 'E-commerce'],
      link: 'https://canlightclothing.chukwuamakanwachukwu.com/',
    },
    {
      cat: 'apps', type: 'image', title: 'MHA Quiz',
      media: './images/mha-quiz.png',
      desc: 'Interactive quiz inspired by My Hero Academia, built with HTML, CSS and JavaScript.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://mhafanquiz.chukwuamakanwachukwu.com/',
    },
    {
      cat: 'electronics', type: 'video', title: 'Motion Detection System',
      media: './images/Intruder_alert_system_with_PIR_Sensor.mp4',
      desc: 'An intruder alert system built with an Arduino and a PIR motion sensor.',
      tags: ['Arduino', 'PIR sensor'],
    },
    {
      cat: 'electronics', type: 'video', title: 'Keypad Connection',
      media: './images/Keypad_connection_with_arduino.mp4',
      desc: 'A keypad connected to an Arduino, working together with an LCD monitor.',
      tags: ['Arduino', 'Keypad', 'LCD'],
    },
    {
      cat: 'electronics', type: 'video', title: 'LCD Showcase',
      media: './images/LCD_Monitor_with_arduino.mp4',
      desc: 'An LCD monitor connected to and controlled by an Arduino.',
      tags: ['Arduino', 'LCD'],
    },
    {
      cat: 'electronics', type: 'video', title: 'Distance Meter',
      media: './images/LCD_monitor_with_Ultrasonic_sensor.mp4',
      desc: 'A distance meter built from an Arduino, an ultrasonic sensor and an LCD monitor.',
      tags: ['Arduino', 'Ultrasonic sensor', 'LCD'],
    },
    {
      cat: 'electronics', type: 'video', title: 'LED Showcase',
      media: './images/LED_Switch_display.mp4',
      desc: 'LED lights controlled with a switch, built on an Arduino.',
      tags: ['Arduino', 'LED lights'],
    },
    {
      cat: 'electronics', type: 'video', title: 'Obstacle Detector',
      media: './images/Obstacle_detector_with_an_IR_Sensor.mp4',
      desc: 'An obstacle detector built with an Arduino, an IR sensor and an LED light.',
      tags: ['Arduino', 'IR sensor', 'LED'],
    },
    {
      cat: 'electronics', type: 'video', title: 'Digital Protractor',
      media: './images/Servo_monitor_with_arduino.mp4',
      desc: 'A digital protractor built with an Arduino and a servo motor.',
      tags: ['Arduino', 'Servo motor'],
    },
    {
      cat: 'art', type: 'image', title: 'African Queen',
      media: './images/African_Queen.jpg',
      desc: 'It showcases the beauty in royalty.',
      tags: ['Digital art', 'Cartoon'],
    },
    {
      cat: 'art', type: 'image', title: 'Cold Wolf',
      media: './images/Cold_Wolf.jpg',
      desc: 'It expresses my admiration for wolves.',
      tags: ['Digital art', 'Cartoon'],
    },
    {
      cat: 'art', type: 'image', title: 'Tropical',
      media: './images/Tropical_Theme.jpg',
      desc: 'The theme reminds me of a tropical scene at a beach.',
      tags: ['Digital art', 'Cartoon'],
    },
    {
      cat: 'art', type: 'image', title: 'The Art of Tradition',
      media: './images/The_Art_of_Tradition.jpg',
      desc: 'It displays the pride in tradition.',
      tags: ['Digital art', 'Cartoon'],
    },
    {
      cat: 'art', type: 'image', title: 'The Joy of a Child',
      media: './images/The_Joy_of_a_Child.jpg',
      desc: 'It expresses the joy of a free child.',
      tags: ['Digital art', 'Cartoon'],
    },
  ];

  const ROLES = [
    {
      text: 'Aspiring Full Stack Developer', mode: 'icons',
      slides: [
        ['https://img.icons8.com/color/144/html-5--v1.png', 'HTML5'],
        ['https://img.icons8.com/color/144/react-native.png', 'ReactJS'],
        ['https://img.icons8.com/color/144/firebase.png', 'Firebase'],
        ['https://img.icons8.com/color/144/mongodb.png', 'MongoDB'],
        ['https://img.icons8.com/color/144/css3.png', 'CSS3'],
        ['./images/python_logo.png', 'Python'],
      ],
    },
    {
      text: 'Artistic Cartoonist', mode: 'art',
      slides: [
        ['./images/The_Joy_of_a_Child.jpg', 'The Joy of a Child'],
        ['./images/Cold_Wolf.jpg', 'Cold Wolf'],
        ['./images/African_Queen.jpg', 'African Queen'],
        ['./images/Tropical_Theme.jpg', 'Tropical'],
      ],
    },
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagList = (tags) => tags.map((t) => `<li>${esc(t)}</li>`).join('');

  /* ---------------------------------------------------------------
     Small effects: ripple + confetti
     --------------------------------------------------------------- */
  document.addEventListener('pointerdown', (e) => {
    const host = e.target.closest('.btn, .round, .tool, .totop');
    if (!host || reduce) return;
    const r = host.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span');
    s.className = 'rip';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    host.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }, { passive: true });

  function burst(x, y, n = 22) {
    if (reduce) return;
    const colors = ['#2f6bff', '#38a8ff', '#67e8f9', '#ffffff', '#9fc4ff'];
    for (let i = 0; i < n; i++) {
      const el = document.createElement('i');
      el.className = 'confetti';
      el.style.left = `${x}px`; el.style.top = `${y}px`;
      el.style.background = colors[i % colors.length];
      document.body.appendChild(el);
      const a = Math.random() * Math.PI * 2; const v = 90 + Math.random() * 160;
      const anim = el.animate([
        { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * v}px, ${Math.sin(a) * v + 90}px) rotate(${Math.random() * 720 - 360}deg) scale(0.5)`, opacity: 0 },
      ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.8,.3,1)' });
      anim.onfinish = () => el.remove();
    }
  }

  /* ---------------------------------------------------------------
     Theme: night / day with a circular reveal
     --------------------------------------------------------------- */
  const themeBtn = $('#theme-btn');
  const metaTheme = $('meta[name="theme-color"]');
  function setTheme(t, x, y) {
    const apply = () => {
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('cl-theme', t); } catch { /* ignore */ }
      themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      if (metaTheme) metaTheme.content = t === 'light' ? '#e9f2ff' : '#050b1f';
    };
    if (!document.startViewTransition || reduce) { apply(); return; }
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 950, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  }
  function toggleTheme(x, y) {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    const r = themeBtn.getBoundingClientRect();
    setTheme(next, x ?? r.left + r.width / 2, y ?? r.top + r.height / 2);
  }
  themeBtn.addEventListener('click', (e) => toggleTheme(e.clientX, e.clientY));
  if (root.getAttribute('data-theme') === 'light') themeBtn.setAttribute('aria-label', 'Switch to dark theme');

  /* ---------------------------------------------------------------
     Intro: real asset preloader, then the curtain lifts
     --------------------------------------------------------------- */
  const loader = $('#loader');
  const loadBar = $('#load-bar'); const loadPct = $('#load-pct');
  const nameEl = $('.name');
  function ready() {
    root.classList.add('ready');
    setTimeout(() => nameEl.classList.add('settled'), 3600);
  }
  let seen = false;
  try { seen = !!sessionStorage.getItem('cl-seen'); } catch { /* ignore */ }
  if (!loader || reduce || seen) {
    if (loader) loader.remove();
    ready();
  } else {
    document.body.style.overflow = 'hidden';
    const critical = ['./images/CANLight_Logo_2.png', './images/china2.png', ...ROLES[0].slides.slice(0, 3).map((s) => s[0]), PROJECTS[0].media, PROJECTS[1].media];
    let done = 0;
    const bump = () => { done++; loadBar.style.transform = `scaleX(${done / critical.length})`; loadPct.textContent = `${Math.round((done / critical.length) * 100)}%`; };
    const assets = Promise.all(critical.map((src) => new Promise((res) => {
      const im = new Image();
      im.onload = im.onerror = () => { bump(); res(); };
      im.src = src;
    })));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    Promise.race([assets, wait(4200)]).then(() => wait(Math.max(0, 900))).then(() => {
      loadBar.style.transform = 'scaleX(1)'; loadPct.textContent = '100%';
      loader.classList.add('done');
      setTimeout(ready, 350);
      setTimeout(() => { loader.remove(); document.body.style.overflow = ''; }, 1500);
      try { sessionStorage.setItem('cl-seen', '1'); } catch { /* ignore */ }
    });
  }

  /* ---------------------------------------------------------------
     Text splitting + fit-to-width name
     --------------------------------------------------------------- */
  let charIdx = 0;
  $$('[data-chars]').forEach((line) => {
    const text = line.textContent;
    line.innerHTML = '';
    [...text].forEach((c) => {
      const s = document.createElement('span');
      s.className = 'ch'; s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', charIdx++);
      s.textContent = c;
      line.appendChild(s);
    });
  });
  function fitName() {
    nameEl.style.fontSize = '';
    const box = nameEl.parentElement.clientWidth;
    const w = Math.max(...$$('.line', nameEl).map((l) => l.scrollWidth));
    if (w > box) nameEl.style.fontSize = `${(parseFloat(getComputedStyle(nameEl).fontSize) * box / w * 0.97).toFixed(1)}px`;
  }
  fitName();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
  let rz = 0;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(fitName, 120); });

  $$('[data-split]').forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    el.setAttribute('aria-label', text);
    el.innerHTML = '';
    text.split(' ').forEach((w, i, arr) => {
      const o = document.createElement('span'); o.className = 'w'; o.setAttribute('aria-hidden', 'true');
      const n = document.createElement('span'); n.textContent = w; n.style.setProperty('--i', i);
      o.appendChild(n); el.appendChild(o);
      if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      reveal.unobserve(el);
      if (el.hasAttribute('data-reveal')) {
        setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('in'); el.style.removeProperty('--d'); }, 1900);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal], [data-split]').forEach((el) => reveal.observe(el));

  const counters = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      counters.unobserve(el);
      const to = Number(el.dataset.count);
      if (reduce) { el.textContent = `${to}+`; return; }
      const start = performance.now();
      const run = (now) => {
        const p = Math.min(1, (now - start) / 1600);
        el.textContent = `${Math.round(to * (1 - Math.pow(1 - p, 3)))}+`;
        if (p < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => { el.textContent = '0+'; counters.observe(el); });

  // pause animations that are off screen
  const pauser = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting));
  }, { rootMargin: '120px' });
  ['#strip', '#orbit-wrap', '#portal', '#contacts'].forEach((s) => { const el = $(s); if (el) pauser.observe(el); });

  /* ---------------------------------------------------------------
     Dock: progress ring, sliding indicator, scroll spy, mobile tuck
     --------------------------------------------------------------- */
  const ringProg = $('#ring-prog'); const topProg = $('#top-prog');
  const rail = $('#rail'); const railNav = $('#rail-nav'); const railInd = $('#rail-ind');
  const railLinks = $$('a', railNav);
  const strip = $('#strip'); const portal = $('#portal'); const ringText = $('.ring-text');
  const CIRC = 144.5;
  let activeLink = railLinks[0];
  let lastY = window.scrollY; let skew = 0; let scrollTick = false; let skewRaf = 0;

  function moveRail() {
    if (!activeLink) return;
    const horizontal = getComputedStyle(railNav).flexDirection === 'row';
    railInd.style.width = `${activeLink.offsetWidth}px`;
    railInd.style.height = `${activeLink.offsetHeight}px`;
    railInd.style.transform = horizontal ? `translateX(${activeLink.offsetLeft}px)` : `translateY(${activeLink.offsetTop}px)`;
  }
  function decaySkew() {
    skew *= 0.88;
    if (Math.abs(skew) < 0.02) skew = 0;
    strip.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
    skewRaf = skew ? requestAnimationFrame(decaySkew) : 0;
  }
  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      ringProg.style.strokeDashoffset = String(CIRC * (1 - p));
      topProg.style.transform = `scaleX(${p})`;
      if (window.innerWidth <= 860) {
        const dy = y - lastY;
        if (dy > 8 && y > 260) rail.classList.add('tuck'); else if (dy < -8 || y < 200) rail.classList.remove('tuck');
      } else rail.classList.remove('tuck');
      if (!reduce) {
        if (y < window.innerHeight * 1.2) portal.style.translate = `0 ${(y * 0.06).toFixed(1)}px`;
        if (ringText) ringText.style.rotate = `${(y * 0.1).toFixed(1)}deg`;
        skew = clamp(skew + (y - lastY) * 0.05, -5, 5);
        if (!skewRaf) skewRaf = requestAnimationFrame(decaySkew);
      }
      lastY = y;
      scrollTick = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  window.addEventListener('resize', moveRail);
  window.addEventListener('load', moveRail);
  moveRail();

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      activeLink = railLinks.find((a) => a.getAttribute('href') === `#${e.target.id}`) || activeLink;
      railLinks.forEach((a) => a.classList.toggle('active', a === activeLink));
      moveRail();
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'about', 'projects', 'skills', 'contacts'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  railLinks[0].classList.add('active');

  /* ---------------------------------------------------------------
     Cursor glow, ring and magnetic buttons (desktop only)
     --------------------------------------------------------------- */
  if (canHover && !reduce) {
    const glow = $('#glow'); const cur = $('#cursor');
    let tx = -100; let ty = -100; let gx = -100; let gy = -100; let cx = -100; let cy = -100; let running = false;
    const loop = () => {
      gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08;
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - gx) + Math.abs(ty - gy) + Math.abs(tx - cx) + Math.abs(ty - cy) > 0.4) requestAnimationFrame(loop); else running = false;
    };
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX; ty = e.clientY;
      glow.style.opacity = '1'; cur.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => { glow.style.opacity = '0'; cur.classList.remove('on'); });
    document.addEventListener('pointerover', (e) => { cur.classList.toggle('big', !!e.target.closest('a, button, .slide3d, [data-magnet]')); });
    $$('[data-magnet]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${(e.clientX - (r.left + r.width / 2)) * 0.22}px ${(e.clientY - (r.top + r.height / 2)) * 0.3}px`;
      });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; });
    });
  }

  /* ---------------------------------------------------------------
     Hero: typing roles + rotating portal (mouse and touch tilt)
     --------------------------------------------------------------- */
  const typeEl = $('#type-effect');
  const heroStage = $('#skills-carousel');
  const frame = $('#frame');
  let slideTimer = null;
  function setSlides(role) {
    clearInterval(slideTimer);
    frame.dataset.mode = role.mode;
    heroStage.innerHTML = role.slides.map(([src, label], i) =>
      `<figure class="slide${i === 0 ? ' active' : ''}"><img src="${esc(src)}" alt="${esc(label)}" decoding="async"><figcaption>${esc(label)}</figcaption></figure>`).join('');
    const nodes = $$('.slide', heroStage);
    let i = 0;
    slideTimer = setInterval(() => {
      if (document.hidden) return;
      nodes[i].classList.remove('active');
      i = (i + 1) % nodes.length;
      nodes[i].classList.add('active');
    }, 2200);
  }
  // warm the second role's images so the swap is instant
  ROLES[1].slides.forEach(([src]) => { const im = new Image(); im.src = src; });
  let roleIdx = 0; let chIdx = 0; let deleting = false;
  function type() {
    const role = ROLES[roleIdx];
    chIdx += deleting ? -1 : 1;
    typeEl.textContent = role.text.slice(0, chIdx);
    let delay = deleting ? 45 : 85;
    if (!deleting && chIdx === role.text.length) { deleting = true; delay = 2400; }
    else if (deleting && chIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % ROLES.length; delay = 500; setSlides(ROLES[roleIdx]); }
    setTimeout(type, delay);
  }
  setSlides(ROLES[0]);
  if (reduce) typeEl.textContent = ROLES[0].text; else setTimeout(type, 2400);

  if (!reduce) {
    const notes = $$('.note', portal);
    const tilt = (e) => {
      const r = portal.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width - 0.5, -0.8, 0.8); const y = clamp((e.clientY - r.top) / r.height - 0.5, -0.8, 0.8);
      frame.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
      notes.forEach((n, i) => { n.style.translate = `${x * (16 + i * 8)}px ${y * (16 + i * 8)}px`; });
    };
    const rest = () => { frame.style.transform = ''; notes.forEach((n) => { n.style.translate = ''; }); };
    portal.addEventListener('pointermove', tilt);
    portal.addEventListener('pointerleave', rest);
    portal.addEventListener('pointerup', () => { if (!canHover) setTimeout(rest, 500); });
  }

  /* ---------------------------------------------------------------
     Projects: the curved stage
     --------------------------------------------------------------- */
  const stage = $('#stage');
  const filters = $('#filters');
  const filterBtns = $$('button', filters);
  const filterInd = $('.f-ind', filters);
  const detail = $('#detail');
  const dKind = $('#d-kind'); const dTitle = $('#d-title'); const dDesc = $('#d-desc'); const dTags = $('#d-tags');
  const dOpen = $('#d-open'); const dLink = $('#d-link'); const pcount = $('#pcount'); const ticksEl = $('#ticks');

  const slides = PROJECTS.map((p, i) => {
    const k = KINDS[p.cat];
    const el = document.createElement('div');
    el.className = 'slide3d';
    el.dataset.i = i;
    el.setAttribute('role', 'group');
    el.tabIndex = -1;
    el.innerHTML = '<div class="m">'
      + (p.type === 'video'
        ? `<video src="${esc(p.media)}#t=0.8" muted loop playsinline preload="${i < 5 ? 'auto' : 'metadata'}" aria-hidden="true"></video>`
        : `<img src="${esc(p.media)}" alt="${esc(p.title)}" decoding="async" draggable="false">`)
      + `</div><span class="kind" style="--dot:${k.dot}"><i></i>${k.label}</span><div class="cap"><h4>${esc(p.title)}</h4></div><i class="shade"></i><i class="glare"></i>`;
    stage.appendChild(el);
    return el;
  });
  const shades = slides.map((el) => $('.shade', el));
  const mediaBoxes = slides.map((el) => $('.m', el));

  let list = PROJECTS.map((_, i) => i);
  let pos = 2.6; let target = 0; let spread = 1;
  let active = -1; let raf = 0; let dragging = false; let stageVisible = false; let swapTimer = 0; let userMoved = false;
  let tiltX = 0; let tiltY = 0; let tgtX = 0; let tgtY = 0;
  const mobileQ = window.matchMedia('(max-width: 560px)');

  function render() {
    const cardW = slides[0].offsetWidth || 300;
    const mob = mobileQ.matches;
    const R = cardW * (mob ? 1.75 : 2.1);
    const STEP = mob ? 0.56 : 0.47;
    const act = Math.round(pos);
    list.forEach((pi, k) => {
      const el = slides[pi];
      const o = k - pos;
      const ao = Math.abs(o);
      const th = clamp(o, -3.4, 3.4) * STEP * spread;
      const x = Math.sin(th) * R;
      const z = (Math.cos(th) - 1) * R;
      const y = ao * ao * 8 * spread;
      let rot = (-th * 180) / Math.PI;
      const op = clamp(1 - Math.max(0, ao - 0.55) * 0.34, 0, 1);
      const visible = op > 0.02;
      el.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) return;
      const isAct = k === act;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${isAct ? tiltY.toFixed(2) : 0}deg) rotateY(${(rot + (isAct ? tiltX : 0)).toFixed(2)}deg)`;
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(100 - Math.round(ao * 10));
      shades[pi].style.opacity = Math.min(0.72, ao * 0.24).toFixed(3);
      mediaBoxes[pi].style.transform = `translate3d(${(-o * 14).toFixed(1)}px, 0, 0) scale(1.2)`;
      el.style.pointerEvents = ao > 3.4 ? 'none' : 'auto';
    });
    syncActive(false);
  }

  function tick() {
    const d = target - pos;
    if (!dragging) pos += d * 0.11;
    tiltX += (tgtX - tiltX) * 0.14; tiltY += (tgtY - tiltY) * 0.14;
    render();
    if (dragging || Math.abs(d) > 0.0008 || Math.abs(tgtX - tiltX) + Math.abs(tgtY - tiltY) > 0.02) raf = requestAnimationFrame(tick);
    else { pos = target; render(); raf = 0; }
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  function playActive() {
    slides.forEach((el, pi) => {
      const v = $('video', el);
      if (!v) return;
      const isActive = list[active] === pi && stageVisible && !reduce && !document.hidden;
      if (isActive) v.play().catch(() => {}); else v.pause();
    });
  }
  document.addEventListener('visibilitychange', playActive);

  function fillDetail(a) {
    const p = PROJECTS[list[a]]; const k = KINDS[p.cat];
    dKind.style.setProperty('--dot', k.dot);
    dKind.innerHTML = `<i></i>${k.label}`;
    dTitle.textContent = p.title;
    dDesc.textContent = p.desc;
    dTags.innerHTML = tagList(p.tags);
    if (p.link) { dLink.href = p.link; dLink.hidden = false; } else { dLink.hidden = true; }
    pcount.innerHTML = `<b>${String(a + 1).padStart(2, '0')}</b> / ${String(list.length).padStart(2, '0')}`;
  }

  function syncActive(force) {
    const a = clamp(Math.round(pos), 0, list.length - 1);
    if (a === active && !force) return;
    const first = active === -1;
    active = a;
    slides.forEach((el, pi) => {
      const k = list.indexOf(pi);
      el.tabIndex = list[a] === pi ? 0 : -1;
      el.setAttribute('aria-label', k >= 0 ? `${PROJECTS[pi].title}, ${k + 1} of ${list.length}` : PROJECTS[pi].title);
      const v = $('video', el);
      if (v && k >= 0 && Math.abs(k - a) <= 2) v.preload = 'auto';
    });
    $$('button', ticksEl).forEach((t, i) => t.classList.toggle('on', i === a));
    clearTimeout(swapTimer);
    if (first || reduce) fillDetail(a);
    else { detail.classList.add('swap'); swapTimer = setTimeout(() => { fillDetail(active); detail.classList.remove('swap'); }, 170); }
    if (userMoved && !first) buzz(6);
    playActive();
  }

  function buildTicks() {
    ticksEl.innerHTML = list.map((pi) => `<button type="button" aria-label="Go to ${esc(PROJECTS[pi].title)}" title="${esc(PROJECTS[pi].title)}"></button>`).join('');
    $$('button', ticksEl).forEach((b, i) => b.addEventListener('click', () => { userMoved = true; go(i, true); }));
  }
  function go(i, absolute) {
    userMoved = true;
    target = clamp(absolute ? i : Math.round(target) + i, 0, list.length - 1);
    kick();
  }
  function setFilter(f) {
    list = PROJECTS.map((_, i) => i).filter((i) => f === 'all' || PROJECTS[i].cat === f);
    slides.forEach((el, pi) => { el.hidden = !list.includes(pi); });
    pos = Math.min(2.6, list.length - 1); target = 0; active = -1; userMoved = false;
    buildTicks();
    render(); syncActive(true);
    kick();
  }
  function moveFilter() {
    const on = filterBtns.find((b) => b.classList.contains('on'));
    if (!on) return;
    filterInd.style.width = `${on.offsetWidth}px`;
    filterInd.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  filterBtns.forEach((b) => b.addEventListener('click', () => {
    filterBtns.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    moveFilter(); setFilter(b.dataset.filter); buzz(8);
  }));
  window.addEventListener('resize', () => { moveFilter(); render(); });
  window.addEventListener('load', moveFilter);
  moveFilter();

  new IntersectionObserver((entries) => {
    entries.forEach((e) => { stageVisible = e.isIntersecting; if (stageVisible) kick(); playActive(); });
  }, { threshold: 0.25 }).observe(stage);

  // drag / swipe with momentum
  let sx = 0; let spos = 0; let moved = 0; let lastX = 0; let lastT = 0; let vel = 0; let downSlide = null;
  const stepPx = () => (slides[0].offsetWidth || 300) * 0.62;
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; sx = lastX = e.clientX; spos = pos; moved = 0; vel = 0; lastT = performance.now();
    downSlide = e.target.closest('.slide3d');
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('drag');
    kick();
  });
  stage.addEventListener('pointermove', (e) => {
    if (dragging) {
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) userMoved = true;
      pos = clamp(spos - dx / stepPx(), -0.35, list.length - 0.65);
      const now = performance.now();
      vel = ((lastX - e.clientX) / stepPx()) / Math.max(1, now - lastT) * 16;
      lastX = e.clientX; lastT = now;
      return;
    }
    if (!canHover || reduce) return;
    const el = slides[list[active]];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; const py = (e.clientY - r.top) / r.height;
    const inside = px >= 0 && px <= 1 && py >= 0 && py <= 1;
    el.classList.toggle('hot', inside);
    if (inside) {
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`); el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      tgtX = (px - 0.5) * 10; tgtY = (0.5 - py) * 8;
    } else { tgtX = 0; tgtY = 0; }
    kick();
  });
  stage.addEventListener('pointerleave', () => { tgtX = 0; tgtY = 0; slides.forEach((el) => el.classList.remove('hot')); kick(); });
  function endDrag() {
    if (!dragging) return;
    dragging = false; stage.classList.remove('drag');
    if (moved < 6 && downSlide) {
      const k = list.indexOf(Number(downSlide.dataset.i));
      if (k === Math.round(target) && k === active) openLb(list[active]); else if (k >= 0) go(k, true);
    } else {
      target = clamp(Math.round(pos + vel * 7), 0, list.length - 1);
    }
    downSlide = null; kick();
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  let wheelAcc = 0; let wheelLock = 0;
  stage.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    wheelAcc += e.deltaX;
    const now = performance.now();
    if (Math.abs(wheelAcc) > 50 && now - wheelLock > 260) { go(Math.sign(wheelAcc)); wheelAcc = 0; wheelLock = now; }
  }, { passive: false });

  $('#prev').addEventListener('click', () => go(-1));
  $('#next').addEventListener('click', () => go(1));
  dOpen.addEventListener('click', () => openLb(list[active]));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(list[active]); }
  });
  stage.addEventListener('mouseenter', () => { stage.dataset.hover = '1'; });
  stage.addEventListener('mouseleave', () => { delete stage.dataset.hover; });

  function focusProject(idx) {
    if (!list.includes(idx)) filterBtns[0].click();
    go(list.indexOf(idx), true);
    $('#projects').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  setFilter('all');

  /* ---------------------------------------------------------------
     Lightbox (swipe on phones: left/right to browse, down to close)
     --------------------------------------------------------------- */
  const lb = $('#lb'); const lbMedia = $('#lb-media'); const lbKind = $('#lb-kind'); const lbTitle = $('#lb-title');
  const lbDesc = $('#lb-desc'); const lbTags = $('#lb-tags'); const lbLink = $('#lb-link'); const lbCount = $('#lb-count');
  let lbPos = 0; let lbList = []; let lastFocus = null;

  function showProject(n) {
    lbPos = (n + lbList.length) % lbList.length;
    const p = PROJECTS[lbList[lbPos]]; const k = KINDS[p.cat];
    lbMedia.innerHTML = p.type === 'video'
      ? `<video src="${esc(p.media)}" controls autoplay muted loop playsinline></video>`
      : `<img src="${esc(p.media)}" alt="${esc(p.title)}">`;
    lbKind.style.setProperty('--dot', k.dot);
    lbKind.innerHTML = `<i></i>${k.label}`;
    lbTitle.textContent = p.title;
    lbDesc.textContent = p.desc;
    lbTags.innerHTML = tagList(p.tags);
    lbCount.textContent = `${lbPos + 1} / ${lbList.length}`;
    if (p.link) { lbLink.href = p.link; lbLink.hidden = false; } else { lbLink.hidden = true; }
  }
  function openLb(index) {
    lbList = list.slice();
    lastFocus = document.activeElement;
    showProject(lbList.indexOf(index));
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    slides.forEach((el) => { const v = $('video', el); if (v) v.pause(); });
    $('#lb-close').focus({ preventScroll: true });
    buzz(10);
  }
  function closeLb() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { if (!lb.classList.contains('open')) lbMedia.innerHTML = ''; }, 500);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    playActive();
  }
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => showProject(lbPos - 1));
  $('#lb-next').addEventListener('click', () => showProject(lbPos + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  let tsx = 0; let tsy = 0;
  lbMedia.addEventListener('touchstart', (e) => { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
  lbMedia.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tsx; const dy = e.changedTouches[0].clientY - tsy;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) { showProject(lbPos + (dx < 0 ? 1 : -1)); buzz(6); }
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLb();
  }, { passive: true });

  /* ---------------------------------------------------------------
     Command palette (Ctrl or Cmd + K)
     --------------------------------------------------------------- */
  const pal = $('#pal'); const palQ = $('#pal-q'); const palList = $('#pal-list');
  const jump = (id) => $(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  function copyEmail() {
    const btn = $('#copy-email');
    const label = $('span', btn);
    const done = () => { label.textContent = 'Copied!'; const r = btn.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); buzz(10); setTimeout(() => { label.textContent = 'Copy email'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).then(done).catch(() => { label.textContent = 'Press Ctrl+C'; });
    else { const t = document.createElement('textarea'); t.value = EMAIL; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch { label.textContent = 'Press Ctrl+C'; } t.remove(); }
  }
  const COMMANDS = [
    ...[['Home', '#home', 'fas fa-house'], ['About', '#about', 'fas fa-user'], ['Projects', '#projects', 'fas fa-layer-group'], ['Skills', '#skills', 'fas fa-atom'], ['Contact', '#contacts', 'fas fa-envelope']]
      .map(([t, id, ic]) => ({ g: 'Go to', t, ic, run: () => jump(id) })),
    ...PROJECTS.map((p, idx) => ({ g: 'Projects', t: p.title, s: KINDS[p.cat].label, ic: KINDS[p.cat].icon, run: () => focusProject(idx) })),
    { g: 'Actions', t: 'Download CV', ic: 'fas fa-download', run: () => $('a[download]').click() },
    { g: 'Actions', t: 'Copy email address', ic: 'far fa-copy', run: copyEmail },
    { g: 'Actions', t: 'Switch theme (day or night)', ic: 'fas fa-circle-half-stroke', run: () => toggleTheme(innerWidth / 2, innerHeight / 3) },
    { g: 'Links', t: 'LinkedIn', ic: 'fab fa-linkedin-in', run: () => window.open('https://ng.linkedin.com/in/chukwuamaka-nwachukwu-188137320', '_blank', 'noopener') },
    { g: 'Links', t: 'GitHub', ic: 'fab fa-github', run: () => window.open('https://github.com/chukwuamaka-nwachukwu', '_blank', 'noopener') },
    { g: 'Links', t: 'Discord', ic: 'fab fa-discord', run: () => window.open('https://discord.com/users/1237442510310346822', '_blank', 'noopener') },
    { g: 'Links', t: 'Send an email', ic: 'fas fa-paper-plane', run: () => { window.location.href = `mailto:${EMAIL}`; } },
  ];
  let palItems = []; let palSel = 0;
  function renderPal() {
    const q = palQ.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    palItems = COMMANDS.filter((c) => q.every((w) => `${c.t} ${c.s || ''} ${c.g}`.toLowerCase().includes(w)));
    palSel = 0;
    if (!palItems.length) { palList.innerHTML = '<li class="pal-empty">Nothing matches that. Try “art” or “contact”.</li>'; return; }
    let lastG = ''; let html = '';
    palItems.forEach((c, k) => {
      if (c.g !== lastG) { html += `<li class="g" role="presentation">${esc(c.g)}</li>`; lastG = c.g; }
      html += `<li class="it${k === 0 ? ' on' : ''}" role="option" data-k="${k}" style="--k:${k}"><span class="ico"><i class="${c.ic}"></i></span><b>${esc(c.t)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ''}</li>`;
    });
    palList.innerHTML = html;
  }
  function selectPal(k) {
    palSel = clamp(k, 0, palItems.length - 1);
    $$('.it', palList).forEach((el) => el.classList.toggle('on', Number(el.dataset.k) === palSel));
    const el = $(`.it[data-k="${palSel}"]`, palList);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
  function openPal() {
    pal.classList.add('open'); pal.setAttribute('aria-hidden', 'false');
    palQ.value = ''; renderPal();
    setTimeout(() => palQ.focus({ preventScroll: true }), 60);
  }
  function closePal() { pal.classList.remove('open'); pal.setAttribute('aria-hidden', 'true'); palQ.blur(); }
  function runPal(k) {
    const c = palItems[k];
    if (!c) return;
    closePal(); setTimeout(c.run, 280);
  }
  $('#open-pal').addEventListener('click', openPal);
  palQ.addEventListener('input', renderPal);
  palList.addEventListener('mousemove', (e) => { const it = e.target.closest('.it'); if (it && Number(it.dataset.k) !== palSel) selectPal(Number(it.dataset.k)); });
  palList.addEventListener('click', (e) => { const it = e.target.closest('.it'); if (it) runPal(Number(it.dataset.k)); });
  pal.addEventListener('click', (e) => { if (e.target === pal) closePal(); });

  document.addEventListener('keydown', (e) => {
    const typing = /^(input|textarea)$/i.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? closePal() : openPal(); return; }
    if (e.key === '/' && !typing && !pal.classList.contains('open') && !lb.classList.contains('open')) { e.preventDefault(); openPal(); return; }
    if (pal.classList.contains('open')) {
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { e.preventDefault(); selectPal(palSel + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selectPal(palSel - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); runPal(palSel); }
      else if (e.key === 'Tab') e.preventDefault();
      return;
    }
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') { closeLb(); return; }
      if (e.key === 'ArrowRight') showProject(lbPos + 1);
      if (e.key === 'ArrowLeft') showProject(lbPos - 1);
      if (e.key === 'Tab') {
        const f = $$('button, a[href]:not([hidden])', lb).filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } else if (stage.dataset.hover) {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    }
  });

  /* ---------------------------------------------------------------
     Skills orbit: scale to fit, tap to label on phones
     --------------------------------------------------------------- */
  const orbitWrap = $('#orbit-wrap'); const orbit = $('#orbit');
  function fitOrbit() {
    const k = clamp(orbitWrap.parentElement.clientWidth / 600, 0.5, 1.08);
    orbit.style.setProperty('--k', k.toFixed(3));
    orbitWrap.style.height = `${600 * k}px`;
  }
  window.addEventListener('resize', fitOrbit); fitOrbit();
  let tapTimer = 0;
  $$('.ic', orbit).forEach((ic) => ic.addEventListener('click', () => {
    $$('.ic.tap', orbit).forEach((x) => x.classList.remove('tap'));
    ic.classList.add('tap'); buzz(5);
    clearTimeout(tapTimer); tapTimer = setTimeout(() => ic.classList.remove('tap'), 2200);
  }));

  /* ---------------------------------------------------------------
     Doodle wall
     --------------------------------------------------------------- */
  const pad = $('#pad'); const pctx = pad.getContext('2d');
  const hint = $('#pad-hint'); const brush = $('#brush');
  let strokes = []; let curStroke = null; let ink = '#38a8ff';

  function drawStroke(s, c, w, h) {
    const p = s.pts;
    if (!p.length) return;
    c.strokeStyle = s.color; c.lineWidth = s.size; c.lineCap = 'round'; c.lineJoin = 'round';
    c.shadowColor = s.color; c.shadowBlur = s.size * 1.6;
    c.beginPath(); c.moveTo(p[0][0] * w, p[0][1] * h);
    if (p.length === 1) c.lineTo(p[0][0] * w + 0.1, p[0][1] * h);
    for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0] * w, p[i][1] * h, ((p[i][0] + p[i + 1][0]) / 2) * w, ((p[i][1] + p[i + 1][1]) / 2) * h);
    if (p.length > 1) c.lineTo(p[p.length - 1][0] * w, p[p.length - 1][1] * h);
    c.stroke(); c.shadowBlur = 0;
  }
  function redraw() {
    const w = pad.clientWidth; const h = pad.clientHeight;
    pctx.clearRect(0, 0, w, h);
    strokes.forEach((s) => drawStroke(s, pctx, w, h));
    hint.classList.toggle('gone', strokes.length > 0);
  }
  function fitPad() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    pad.width = Math.round(pad.clientWidth * dpr); pad.height = Math.round(pad.clientHeight * dpr);
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }
  const padPoint = (e) => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  pad.addEventListener('pointerdown', (e) => {
    pad.setPointerCapture(e.pointerId);
    curStroke = { color: ink, size: Number(brush.value), pts: [padPoint(e)] };
    strokes.push(curStroke); redraw();
  });
  pad.addEventListener('pointermove', (e) => { if (!curStroke) return; curStroke.pts.push(padPoint(e)); redraw(); });
  const endStroke = () => { curStroke = null; };
  pad.addEventListener('pointerup', endStroke); pad.addEventListener('pointercancel', endStroke);
  $$('.sw').forEach((b) => b.addEventListener('click', () => { ink = b.dataset.c; $$('.sw').forEach((x) => x.classList.toggle('on', x === b)); }));
  $('#d-undo').addEventListener('click', () => { strokes.pop(); redraw(); });
  $('#d-clear').addEventListener('click', () => { strokes = []; redraw(); });
  $('#d-save').addEventListener('click', (e) => {
    const w = pad.clientWidth; const h = pad.clientHeight; const dpr = 2;
    const out = document.createElement('canvas'); out.width = w * dpr; out.height = h * dpr;
    const c = out.getContext('2d'); c.scale(dpr, dpr);
    c.fillStyle = '#050b1f'; c.fillRect(0, 0, w, h);
    strokes.forEach((s) => drawStroke(s, c, w, h));
    c.shadowBlur = 0; c.fillStyle = 'rgba(190,220,255,.6)'; c.font = '600 13px sans-serif'; c.textAlign = 'right';
    c.fillText('Doodle for Chukwuamaka Nwachukwu | CANLight', w - 14, h - 14);
    out.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'my-doodle.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    burst(e.clientX, e.clientY, 26);
  });
  window.addEventListener('resize', fitPad);
  fitPad();

  /* ---------------------------------------------------------------
     Contact + footer
     --------------------------------------------------------------- */
  $('#copy-email').addEventListener('click', copyEmail);
  $('#year').textContent = new Date().getFullYear();
})();
/* =====================================================
   CANLIGHT CODES — INTERACTIVE SERVICES
   Expandable Service Pricing
   ===================================================== */

(() => {
  "use strict";

  function initializeServices() {
    const section = document.querySelector(
      ".services-section"
    );

    if (!section) return;

    const buttons = section.querySelectorAll(
      ".service-toggle"
    );

    function closeService(button) {
      const panelId = button.getAttribute(
        "aria-controls"
      );

      const panel = document.getElementById(panelId);

      const label = button.querySelector("span");

      button.setAttribute("aria-expanded", "false");

      if (panel) {
        panel.hidden = true;
      }

      if (label) {
        label.textContent = "Learn More";
      }
    }

    function openService(button) {
      const panelId = button.getAttribute(
        "aria-controls"
      );

      const panel = document.getElementById(panelId);

      const label = button.querySelector("span");

      if (!panel) return;

      button.setAttribute("aria-expanded", "true");

      panel.hidden = false;

      if (label) {
        label.textContent = "Show Less";
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const isOpen =
          button.getAttribute("aria-expanded") === "true";

        // Close other open service cards.
        buttons.forEach((otherButton) => {
          if (otherButton !== button) {
            closeService(otherButton);
          }
        });

        if (isOpen) {
          closeService(button);
        } else {
          openService(button);
        }
      });
    });

    // Allow users to close an expanded service
    // using the Escape key.
    section.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      buttons.forEach((button) => {
        if (
          button.getAttribute("aria-expanded") === "true"
        ) {
          closeService(button);
          button.focus();
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeServices
    );
  } else {
    initializeServices();
  }

})();
/* =====================================================
   CANLIGHT CODES — SERVICE PRICING ACCORDION
===================================================== */

(() => {
  "use strict";

  function initServicePricing() {
    const services = document.querySelector("#services");

    if (!services) return;

    const buttons = services.querySelectorAll(".service-toggle");

    function closePricing(button) {
      const panelId = button.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);

      if (!panel) return;

      button.setAttribute("aria-expanded", "false");
      panel.hidden = true;

      const label = button.querySelector("span:first-child");

      if (label) {
        label.textContent = "View pricing";
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const panelId = button.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);

        if (!panel) return;

        const isOpen =
          button.getAttribute("aria-expanded") === "true";

        // Close other service pricing panels.
        buttons.forEach(closePricing);

        if (isOpen) return;

        // Open selected service.
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;

        const label = button.querySelector("span:first-child");

        if (label) {
          label.textContent = "Hide pricing";
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initServicePricing
    );
  } else {
    initServicePricing();
  }
})();