/* =====================================================================
   Portfolio v2 interactions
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

  /* ---------------------------------------------------------------
     PROJECTS: edit or add here
     cat: 'apps' | 'electronics' | 'art'   type: 'image' | 'video'
     --------------------------------------------------------------- */
  const KINDS = {
    apps: { label: 'Application', dot: '#38a8ff' },
    electronics: { label: 'Electronics', dot: '#67e8f9' },
    art: { label: 'Art', dot: '#9fc4ff' },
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

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagList = (tags) => tags.map((t) => `<li>${esc(t)}</li>`).join('');

  /* ---------------------------------------------------------------
     Intro curtain
     --------------------------------------------------------------- */
  const loader = $('#loader');
  function ready() { root.classList.add('ready'); }
  let seen = false;
  try { seen = !!sessionStorage.getItem('cl-seen'); } catch { /* ignore */ }
  if (!loader || reduce || seen) {
    if (loader) loader.remove();
    ready();
  } else {
    document.body.style.overflow = 'hidden';
    const minWait = new Promise((r) => setTimeout(r, 1350));
    const loaded = new Promise((r) => { if (document.readyState === 'complete') r(); else { window.addEventListener('load', r, { once: true }); setTimeout(r, 3500); } });
    Promise.all([minWait, loaded]).then(() => {
      loader.classList.add('done');
      setTimeout(ready, 350);
      setTimeout(() => { loader.remove(); document.body.style.overflow = ''; }, 1500);
      try { sessionStorage.setItem('cl-seen', '1'); } catch { /* ignore */ }
    });
  }

  /* ---------------------------------------------------------------
     Text splitting (letters for the name, words for headings)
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
        // hand the element back to its normal hover styles after the entrance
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

  /* ---------------------------------------------------------------
     Side dock: progress ring, sliding indicator, scroll spy
     --------------------------------------------------------------- */
  const ringProg = $('#ring-prog');
  const rail = $('#rail');
  const railNav = $('#rail-nav');
  const railInd = $('#rail-ind');
  const railLinks = $$('a', railNav);
  const strip = $('#strip');
  const bpGrid = $('#bp-grid');
  const portal = $('#portal');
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
    strip.style.setProperty('--skew', `${skew}deg`);
    skewRaf = skew ? requestAnimationFrame(decaySkew) : 0;
  }

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ringProg.style.strokeDashoffset = String(CIRC * (1 - (max > 0 ? clamp(y / max, 0, 1) : 0)));
      if (!reduce) {
        bpGrid.style.transform = `translate3d(0, ${y * -0.06}px, 0)`;
        if (y < window.innerHeight * 1.2) portal.style.translate = `0 ${y * 0.07}px`;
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
     Cursor glow, ring and magnetic buttons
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
     Hero: typing roles + rotating portal
     --------------------------------------------------------------- */
  const typeEl = $('#type-effect');
  const stageHero = $('#skills-carousel');
  const frame = $('#frame');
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
  let slideTimer = null;
  function setSlides(role) {
    clearInterval(slideTimer);
    frame.dataset.mode = role.mode;
    stageHero.innerHTML = role.slides.map(([src, label], i) =>
      `<figure class="slide${i === 0 ? ' active' : ''}"><img src="${esc(src)}" alt="${esc(label)}"><figcaption>${esc(label)}</figcaption></figure>`).join('');
    const nodes = $$('.slide', stageHero);
    let i = 0;
    slideTimer = setInterval(() => {
      nodes[i].classList.remove('active');
      i = (i + 1) % nodes.length;
      nodes[i].classList.add('active');
    }, 2200);
  }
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
  if (reduce) typeEl.textContent = ROLES[0].text; else setTimeout(type, 2600);

  if (canHover && !reduce) {
    const notes = $$('.note', portal);
    portal.addEventListener('pointermove', (e) => {
      const r = portal.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
      notes.forEach((n, i) => { n.style.translate = `${x * (16 + i * 8)}px ${y * (16 + i * 8)}px`; });
    });
    portal.addEventListener('pointerleave', () => { frame.style.transform = ''; notes.forEach((n) => { n.style.translate = ''; }); });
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
    el.innerHTML = (p.type === 'video'
      ? `<video src="${esc(p.media)}#t=0.8" muted loop playsinline preload="metadata" aria-hidden="true"></video>`
      : `<img src="${esc(p.media)}" alt="${esc(p.title)}" loading="lazy" draggable="false">`)
      + `<span class="kind" style="--dot:${k.dot}"><i></i>${k.label}</span><div class="cap"><h4>${esc(p.title)}</h4></div><i class="shade"></i>`;
    stage.appendChild(el);
    return el;
  });

  let list = PROJECTS.map((_, i) => i);
  let pos = 0; let target = 0; let spread = reduce ? 1 : 0; let spreadTarget = reduce ? 1 : 0;
  let active = -1; let raf = 0; let dragging = false; let stageVisible = false; let swapTimer = 0;
  const filterFor = () => (filterBtns.find((b) => b.classList.contains('on')) || {}).dataset.filter || 'all';

  function render() {
    const cardW = slides[0].offsetWidth || 300;
    const R = cardW * 2.1;
    const STEP = 0.47;
    list.forEach((pi, k) => {
      const el = slides[pi];
      const o = k - pos;
      const ao = Math.abs(o);
      const th = clamp(o, -3.4, 3.4) * STEP * spread;
      const x = Math.sin(th) * R;
      const z = (Math.cos(th) - 1) * R;
      const y = ao * ao * 8 * spread;
      const rot = (-th * 180) / Math.PI;
      const op = clamp(1 - Math.max(0, ao - 0.55) * 0.34, 0, 1) * clamp(spread * 1.6, 0, 1);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(100 - Math.round(ao * 10));
      el.style.setProperty('--shade', Math.min(0.72, ao * 0.24).toFixed(3));
      el.style.pointerEvents = ao > 3.4 || op < 0.02 ? 'none' : 'auto';
    });
    syncActive(false);
  }

  function tick() {
    const d = target - pos;
    if (!dragging) pos += d * 0.11;
    spread += (spreadTarget - spread) * 0.075;
    render();
    if (dragging || Math.abs(d) > 0.0008 || Math.abs(spreadTarget - spread) > 0.002) raf = requestAnimationFrame(tick);
    else { pos = target; spread = spreadTarget; render(); raf = 0; }
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  function playActive() {
    slides.forEach((el, pi) => {
      const v = $('video', el);
      if (!v) return;
      const isActive = list[active] === pi && stageVisible && !reduce;
      if (isActive) v.play().catch(() => {}); else v.pause();
    });
  }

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
    });
    $$('button', ticksEl).forEach((t, i) => t.classList.toggle('on', i === a));
    clearTimeout(swapTimer);
    if (first || reduce) fillDetail(a);
    else { detail.classList.add('swap'); swapTimer = setTimeout(() => { fillDetail(active); detail.classList.remove('swap'); }, 170); }
    playActive();
  }

  function buildTicks() {
    ticksEl.innerHTML = list.map((pi, i) => `<button type="button" aria-label="Go to ${esc(PROJECTS[pi].title)}" title="${esc(PROJECTS[pi].title)}"></button>`).join('');
    $$('button', ticksEl).forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  }

  function go(i, absolute) {
    target = clamp(absolute ? i : Math.round(target) + i, 0, list.length - 1);
    kick();
  }

  function setFilter(f) {
    list = PROJECTS.map((p, i) => i).filter((i) => f === 'all' || PROJECTS[i].cat === f);
    slides.forEach((el, pi) => { el.hidden = !list.includes(pi); });
    pos = 0; target = 0; active = -1;
    spread = reduce ? 1 : 0; spreadTarget = 1;
    buildTicks();
    render(); syncActive(true);
    kick();
  }

  filterBtns.forEach((b) => b.addEventListener('click', () => {
    filterBtns.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    moveFilter();
    setFilter(b.dataset.filter);
  }));
  function moveFilter() {
    const on = filterBtns.find((b) => b.classList.contains('on'));
    if (!on) return;
    filterInd.style.width = `${on.offsetWidth}px`;
    filterInd.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  window.addEventListener('resize', () => { moveFilter(); render(); });
  window.addEventListener('load', moveFilter);
  moveFilter();

  // fan the cards out the first time the stage appears
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      stageVisible = e.isIntersecting;
      if (e.isIntersecting && spreadTarget < 1) spreadTarget = 1;
      if (e.isIntersecting) kick();
      playActive();
    });
  }, { threshold: 0.25 }).observe(stage);
  if (!reduce) spreadTarget = 0;

  // drag / swipe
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
    if (!dragging) return;
    const dx = e.clientX - sx;
    moved = Math.max(moved, Math.abs(dx));
    pos = clamp(spos - dx / stepPx(), -0.35, list.length - 0.65);
    const now = performance.now();
    vel = ((lastX - e.clientX) / stepPx()) / Math.max(1, now - lastT) * 16;
    lastX = e.clientX; lastT = now;
  });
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

  // horizontal wheel / trackpad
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

  setFilter('all');
  if (!reduce) { spread = 0; spreadTarget = 0; }

  /* ---------------------------------------------------------------
     Lightbox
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('open')) { closeLb(); return; }
    if (lb.classList.contains('open')) {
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
     Skills orbit: scale to fit
     --------------------------------------------------------------- */
  const orbitWrap = $('#orbit-wrap'); const orbit = $('#orbit');
  function fitOrbit() {
    const k = clamp(orbitWrap.parentElement.clientWidth / 600, 0.5, 1.08);
    orbit.style.setProperty('--k', k.toFixed(3));
    orbitWrap.style.height = `${600 * k}px`;
  }
  window.addEventListener('resize', fitOrbit); fitOrbit();

  /* ---------------------------------------------------------------
     Contact + footer
     --------------------------------------------------------------- */
  const copyBtn = $('#copy-email');
  copyBtn.addEventListener('click', async () => {
    const email = 'chukwuamaka.nwachukwu@gmail.com';
    const label = $('span', copyBtn);
    try { await navigator.clipboard.writeText(email); label.textContent = 'Copied!'; }
    catch {
      const t = document.createElement('textarea'); t.value = email; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); label.textContent = 'Copied!'; } catch { label.textContent = 'Press Ctrl+C'; }
      t.remove();
    }
    setTimeout(() => { label.textContent = 'Copy email'; }, 1800);
  });
  $('#year').textContent = new Date().getFullYear();
})();