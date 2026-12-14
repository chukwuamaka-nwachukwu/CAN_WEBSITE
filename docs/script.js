
/* =====================================================================
   PORTFOLIO V2 — OPTIMISED INTERACTIONS
   Responsive • Progressive Media Loading • Accessible • Animated

   To add a project, add one object to the PROJECTS list below.

   cat:  'apps' | 'electronics' | 'art'
   type: 'image' | 'video'
   ===================================================================== */

(() => {
  'use strict';

  /* ---------------------------------------------------------------
     1. HELPERS & GLOBAL SETTINGS
  --------------------------------------------------------------- */

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, value));

  const root = document.documentElement;

  const reduce = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const canHover = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

  const safeObserver = 'IntersectionObserver' in window;

  const observe = (elements, callback, options = {}) => {
    if (!safeObserver) {
      elements.forEach((element) => callback([{
        target: element,
        isIntersecting: true,
      }]));
      return null;
    }

    const observer = new IntersectionObserver(callback, options);
    elements.forEach((element) => observer.observe(element));
    return observer;
  };

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character]);

  const tagList = (tags = []) =>
    tags.map((tag) => `<li>${esc(tag)}</li>`).join('');

  const setText = (element, value) => {
    if (element) element.textContent = value;
  };

  const listen = (element, event, callback, options) => {
    if (element) {
      element.addEventListener(event, callback, options);
    }
  };

  /* ---------------------------------------------------------------
     2. PROJECT DATA
  --------------------------------------------------------------- */

  const KINDS = {
    apps: {
      label: 'Application',
      dot: '#38a8ff',
    },

    electronics: {
      label: 'Electronics',
      dot: '#67e8f9',
    },

    art: {
      label: 'Art',
      dot: '#9fc4ff',
    },
  };

  const PROJECTS = [
    {
      cat: 'apps',
      type: 'image',
      title: 'CANLight Clothing',
      media: './images/CANLIght_Clothing.png',

      desc: 'A modern e-commerce platform showcasing a stylish clothing brand with authentication, category browsing, and responsive design. Inspired by the Zero to Mastery capstone project, it has been customized with unique branding, UI themes, and features to fit my vision. Built with React.js and Firebase.',

      tags: ['React.js', 'Firebase', 'E-commerce'],

      link: 'https://canlightclothing.chukwuamakanwachukwu.com/',
    },

    {
      cat: 'apps',
      type: 'image',
      title: 'MHA Quiz',
      media: './images/mha-quiz.png',

      desc: 'Interactive quiz inspired by My Hero Academia, built with HTML, CSS and JavaScript.',

      tags: ['HTML', 'CSS', 'JavaScript'],

      link: 'https://mhafanquiz.chukwuamakanwachukwu.com/',
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'Motion Detection System',
      media: './images/Intruder_alert_system_with_PIR_Sensor.mp4',

      desc: 'An intruder alert system built with an Arduino and a PIR motion sensor.',

      tags: ['Arduino', 'PIR sensor'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'Keypad Connection',
      media: './images/Keypad_connection_with_arduino.mp4',

      desc: 'A keypad connected to an Arduino, working together with an LCD monitor.',

      tags: ['Arduino', 'Keypad', 'LCD'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'LCD Showcase',
      media: './images/LCD_Monitor_with_arduino.mp4',

      desc: 'An LCD monitor connected to and controlled by an Arduino.',

      tags: ['Arduino', 'LCD'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'Distance Meter',
      media: './images/LCD_monitor_with_Ultrasonic_sensor.mp4',

      desc: 'A distance meter built from an Arduino, an ultrasonic sensor and an LCD monitor.',

      tags: ['Arduino', 'Ultrasonic sensor', 'LCD'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'LED Showcase',
      media: './images/LED_Switch_display.mp4',

      desc: 'LED lights controlled with a switch, built on an Arduino.',

      tags: ['Arduino', 'LED lights'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'Obstacle Detector',
      media: './images/Obstacle_detector_with_an_IR_Sensor.mp4',

      desc: 'An obstacle detector built with an Arduino, an IR sensor and an LED light.',

      tags: ['Arduino', 'IR sensor', 'LED'],
    },

    {
      cat: 'electronics',
      type: 'video',
      title: 'Digital Protractor',
      media: './images/Servo_monitor_with_arduino.mp4',

      desc: 'A digital protractor built with an Arduino and a servo motor.',

      tags: ['Arduino', 'Servo motor'],
    },

    {
      cat: 'art',
      type: 'image',
      title: 'African Queen',
      media: './images/African_Queen.jpg',

      desc: 'It showcases the beauty in royalty.',

      tags: ['Digital art', 'Cartoon'],
    },

    {
      cat: 'art',
      type: 'image',
      title: 'Cold Wolf',
      media: './images/Cold_Wolf.jpg',

      desc: 'It expresses my admiration for wolves.',

      tags: ['Digital art', 'Cartoon'],
    },

    {
      cat: 'art',
      type: 'image',
      title: 'Tropical',
      media: './images/Tropical_Theme.jpg',

      desc: 'The theme reminds me of a tropical scene at a beach.',

      tags: ['Digital art', 'Cartoon'],
    },

    {
      cat: 'art',
      type: 'image',
      title: 'The Art of Tradition',
      media: './images/The_Art_of_Tradition.jpg',

      desc: 'It displays the pride in tradition.',

      tags: ['Digital art', 'Cartoon'],
    },

    {
      cat: 'art',
      type: 'image',
      title: 'The Joy of a Child',
      media: './images/The_Joy_of_a_Child.jpg',

      desc: 'It expresses the joy of a free child.',

      tags: ['Digital art', 'Cartoon'],
    },
  ];

  /* ---------------------------------------------------------------
     3. INTRO LOADER
  --------------------------------------------------------------- */

  const loader = $('#loader');

  function ready() {
    root.classList.add('ready');
  }

  let seen = false;

  try {
    seen = !!sessionStorage.getItem('cl-seen');
  } catch {
    // Storage may be unavailable.
  }

  if (!loader || reduce || seen) {
    loader?.remove();
    ready();
  } else {
    document.body.style.overflow = 'hidden';

    const minWait = new Promise((resolve) => {
      setTimeout(resolve, 1350);
    });

    const loaded = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', resolve, { once: true });
        setTimeout(resolve, 3500);
      }
    });

    Promise.all([minWait, loaded]).then(() => {
      if (!loader.isConnected) {
        ready();
        document.body.style.overflow = '';
        return;
      }

      loader.classList.add('done');

      setTimeout(ready, 350);

      setTimeout(() => {
        loader.remove();
        document.body.style.overflow = '';
      }, 1500);

      try {
        sessionStorage.setItem('cl-seen', '1');
      } catch {
        // Ignore storage errors.
      }
    });
  }

  /* ---------------------------------------------------------------
     4. TEXT ANIMATIONS
  --------------------------------------------------------------- */

  let charIdx = 0;

  $$('[data-chars]').forEach((line) => {
    const text = line.textContent;

    line.innerHTML = '';

    [...text].forEach((character) => {
      const span = document.createElement('span');

      span.className = 'ch';
      span.setAttribute('aria-hidden', 'true');

      span.style.setProperty('--i', charIdx++);
      span.textContent = character;

      line.appendChild(span);
    });
  });

  $$('[data-split]').forEach((element) => {
    const text = element.textContent.trim().replace(/\s+/g, ' ');

    element.setAttribute('aria-label', text);
    element.innerHTML = '';

    text.split(' ').forEach((word, index, words) => {
      const outer = document.createElement('span');
      outer.className = 'w';
      outer.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');

      inner.textContent = word;
      inner.style.setProperty('--i', index);

      outer.appendChild(inner);
      element.appendChild(outer);

      if (index < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
  });

  /* ---------------------------------------------------------------
     5. REVEAL ANIMATIONS
  --------------------------------------------------------------- */

  const revealElements = $$('[data-reveal], [data-split]');

  const revealObserver = observe(
    revealElements,
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;

        element.classList.add('in');

        revealObserver?.unobserve(element);

        if (element.hasAttribute('data-reveal')) {
          setTimeout(() => {
            element.removeAttribute('data-reveal');
            element.classList.remove('in');
            element.style.removeProperty('--d');
          }, 1900);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -6% 0px',
    }
  );

  /* ---------------------------------------------------------------
     6. ANIMATED COUNTERS
  --------------------------------------------------------------- */

  const counterElements = $$('[data-count]');

  const counterObserver = observe(
    counterElements,
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;

        counterObserver?.unobserve(element);

        const total = Number(element.dataset.count) || 0;

        if (reduce) {
          element.textContent = `${total}+`;
          return;
        }

        const start = performance.now();

        const animate = (now) => {
          const progress = Math.min(1, (now - start) / 1600);

          const eased = 1 - Math.pow(1 - progress, 3);

          element.textContent =
            `${Math.round(total * eased)}+`;

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      });
    },
    { threshold: 0.6 }
  );

  counterElements.forEach((element) => {
    element.textContent = '0+';
  });

  /* ---------------------------------------------------------------
     7. NAVIGATION DOCK & SCROLL PROGRESS
  --------------------------------------------------------------- */

  const ringProg = $('#ring-prog');
  const railNav = $('#rail-nav');
  const railInd = $('#rail-ind');

  const railLinks = railNav
    ? $$('a', railNav)
    : [];

  const strip = $('#strip');
  const bpGrid = $('#bp-grid');
  const portal = $('#portal');

  const CIRC = 144.5;

  let activeLink = railLinks[0] || null;
  let lastY = window.scrollY;

  let skew = 0;
  let scrollTick = false;
  let skewRaf = 0;

  function moveRail() {
    if (!activeLink || !railInd || !railNav) return;

    const horizontal =
      getComputedStyle(railNav).flexDirection === 'row';

    railInd.style.width = `${activeLink.offsetWidth}px`;
    railInd.style.height = `${activeLink.offsetHeight}px`;

    railInd.style.transform = horizontal
      ? `translateX(${activeLink.offsetLeft}px)`
      : `translateY(${activeLink.offsetTop}px)`;
  }

  function decaySkew() {
    if (!strip) {
      skewRaf = 0;
      return;
    }

    skew *= 0.88;

    if (Math.abs(skew) < 0.02) {
      skew = 0;
    }

    strip.style.setProperty('--skew', `${skew}deg`);

    skewRaf = skew
      ? requestAnimationFrame(decaySkew)
      : 0;
  }

  function onScroll() {
    if (scrollTick) return;

    scrollTick = true;

    requestAnimationFrame(() => {
      const y = window.scrollY;

      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      if (ringProg) {
        ringProg.style.strokeDashoffset = String(
          CIRC * (
            1 - (
              max > 0
                ? clamp(y / max, 0, 1)
                : 0
            )
          )
        );
      }

      if (!reduce) {
        if (bpGrid) {
          bpGrid.style.transform =
            `translate3d(0, ${y * -0.06}px, 0)`;
        }

        if (portal && y < window.innerHeight * 1.2) {
          portal.style.translate = `0 ${y * 0.07}px`;
        }

        skew = clamp(
          skew + (y - lastY) * 0.05,
          -5,
          5
        );

        if (!skewRaf && strip) {
          skewRaf = requestAnimationFrame(decaySkew);
        }
      }

      lastY = y;
      scrollTick = false;
    });
  }

  listen(window, 'scroll', onScroll, { passive: true });
  listen(window, 'resize', moveRail);
  listen(window, 'load', moveRail);

  onScroll();
  moveRail();

  const sections = [
    'home',
    'about',
    'projects',
    'skills',
    'contacts',
  ];

  const observedSections = sections
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const spyObserver = observe(
    observedSections,
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        activeLink = railLinks.find(
          (link) =>
            link.getAttribute('href') === `#${entry.target.id}`
        ) || activeLink;

        railLinks.forEach((link) => {
          link.classList.toggle('active', link === activeLink);
        });

        moveRail();
      });
    },
    {
      rootMargin: '-45% 0px -50% 0px',
    }
  );

  if (railLinks[0]) {
    railLinks[0].classList.add('active');
  }

  /* ---------------------------------------------------------------
     8. CUSTOM CURSOR & MAGNETIC EFFECTS
  --------------------------------------------------------------- */

  if (canHover && !reduce) {
    const glow = $('#glow');
    const cursor = $('#cursor');

    if (glow && cursor) {
      let tx = -100;
      let ty = -100;

      let gx = -100;
      let gy = -100;

      let cx = -100;
      let cy = -100;

      let running = false;

      const loop = () => {
        gx += (tx - gx) * 0.08;
        gy += (ty - gy) * 0.08;

        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;

        glow.style.transform =
          `translate3d(${gx}px, ${gy}px, 0)`;

        cursor.style.transform =
          `translate3d(${cx}px, ${cy}px, 0)`;

        const distance =
          Math.abs(tx - gx) +
          Math.abs(ty - gy) +
          Math.abs(tx - cx) +
          Math.abs(ty - cy);

        if (distance > 0.4) {
          requestAnimationFrame(loop);
        } else {
          running = false;
        }
      };

      listen(window, 'pointermove', (event) => {
        if (event.pointerType === 'touch') return;

        tx = event.clientX;
        ty = event.clientY;

        glow.style.opacity = '1';
        cursor.classList.add('on');

        if (!running) {
          running = true;
          requestAnimationFrame(loop);
        }
      }, { passive: true });

      listen(document, 'pointerleave', () => {
        glow.style.opacity = '0';
        cursor.classList.remove('on');
      });

      listen(document, 'pointerover', (event) => {
        const target = event.target;

        if (!(target instanceof Element)) return;

        cursor.classList.toggle(
          'big',
          !!target.closest('a, button, .slide3d, [data-magnet]')
        );
      });
    }

    $$('[data-magnet]').forEach((element) => {
      listen(element, 'pointermove', (event) => {
        const rect = element.getBoundingClientRect();

        element.style.translate =
          `${(event.clientX - (rect.left + rect.width / 2)) * 0.22}px ` +
          `${(event.clientY - (rect.top + rect.height / 2)) * 0.3}px`;
      });

      listen(element, 'pointerleave', () => {
        element.style.translate = '';
      });
    });
  }

  /* ---------------------------------------------------------------
     9. HERO: TYPING EFFECT & ROTATING PORTAL
  --------------------------------------------------------------- */

  const typeEl = $('#type-effect');
  const stageHero = $('#skills-carousel');
  const frame = $('#frame');

  const ROLES = [
    {
      text: 'Aspiring Full Stack Developer',
      mode: 'icons',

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
      text: 'Artistic Cartoonist',
      mode: 'art',

      slides: [
        ['./images/The_Joy_of_a_Child.jpg', 'The Joy of a Child'],
        ['./images/Cold_Wolf.jpg', 'Cold Wolf'],
        ['./images/African_Queen.jpg', 'African Queen'],
        ['./images/Tropical_Theme.jpg', 'Tropical'],
      ],
    },
  ];

  let slideTimer = null;
  let roleTimer = null;

  function setSlides(role) {
    if (!stageHero || !frame) return;

    clearInterval(slideTimer);

    frame.dataset.mode = role.mode;

    stageHero.innerHTML = role.slides.map(
      ([src, label], index) => `
        <figure class="slide${index === 0 ? ' active' : ''}">
          <img
            src="${esc(src)}"
            alt="${esc(label)}"
            loading="${index === 0 ? 'eager' : 'lazy'}"
            decoding="async"
            ${index === 0 ? 'fetchpriority="high"' : ''}
          >
          <figcaption>${esc(label)}</figcaption>
        </figure>
      `
    ).join('');

    const nodes = $$('.slide', stageHero);

    if (nodes.length < 2 || reduce) return;

    let index = 0;

    slideTimer = setInterval(() => {
      if (document.hidden) return;

      nodes[index].classList.remove('active');

      index = (index + 1) % nodes.length;

      nodes[index].classList.add('active');
    }, 2200);
  }

  let roleIdx = 0;
  let chIdx = 0;
  let deleting = false;

  function type() {
    if (!typeEl || reduce || document.hidden) return;

    const role = ROLES[roleIdx];

    chIdx += deleting ? -1 : 1;

    typeEl.textContent = role.text.slice(0, chIdx);

    let delay = deleting ? 45 : 85;

    if (!deleting && chIdx === role.text.length) {
      deleting = true;
      delay = 2400;
    } else if (deleting && chIdx === 0) {
      deleting = false;

      roleIdx = (roleIdx + 1) % ROLES.length;

      delay = 500;

      setSlides(ROLES[roleIdx]);
    }

    roleTimer = setTimeout(type, delay);
  }

  setSlides(ROLES[0]);

  if (typeEl) {
    if (reduce) {
      typeEl.textContent = ROLES[0].text;
    } else {
      roleTimer = setTimeout(type, 2600);
    }
  }

  if (canHover && !reduce && portal && frame) {
    const notes = $$('.note', portal);

    listen(portal, 'pointermove', (event) => {
      const rect = portal.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      frame.style.transform =
        `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;

      notes.forEach((note, index) => {
        note.style.translate =
          `${x * (16 + index * 8)}px ${y * (16 + index * 8)}px`;
      });
    });

    listen(portal, 'pointerleave', () => {
      frame.style.transform = '';

      notes.forEach((note) => {
        note.style.translate = '';
      });
    });
  }

  /* ---------------------------------------------------------------
     10. PROJECT CAROUSEL
  --------------------------------------------------------------- */

  const stage = $('#stage');
  const filters = $('#filters');

  const filterBtns = filters
    ? $$('button', filters)
    : [];

  const filterInd = filters
    ? $('.f-ind', filters)
    : null;

  const detail = $('#detail');

  const dKind = $('#d-kind');
  const dTitle = $('#d-title');
  const dDesc = $('#d-desc');
  const dTags = $('#d-tags');

  const dOpen = $('#d-open');
  const dLink = $('#d-link');

  const pcount = $('#pcount');
  const ticksEl = $('#ticks');

  const slides = stage
    ? PROJECTS.map((project, index) => {
        const kind = KINDS[project.cat];

        const element = document.createElement('div');

        element.className = 'slide3d';
        element.dataset.i = index;

        element.setAttribute('role', 'group');
        element.tabIndex = -1;

        element.innerHTML = (
          project.type === 'video'
            ? `
              <video
                data-src="${esc(project.media)}#t=0.8"
                muted
                loop
                playsinline
                preload="none"
                aria-hidden="true">
              </video>
            `
            : `
              <img
                src="${esc(project.media)}"
                alt="${esc(project.title)}"
                loading="lazy"
                decoding="async"
                draggable="false">
            `
        ) + `
          <span class="kind" style="--dot:${kind.dot}">
            <i></i>${kind.label}
          </span>

          <div class="cap">
            <h4>${esc(project.title)}</h4>
          </div>

          <i class="shade"></i>
        `;

        stage.appendChild(element);

        return element;
      })
    : [];

  let list = PROJECTS.map((_, index) => index);

  let pos = 0;
  let target = 0;

  let spread = reduce ? 1 : 0;
  let spreadTarget = reduce ? 1 : 0;

  let active = -1;

  let raf = 0;
  let dragging = false;
  let stageVisible = false;

  let swapTimer = 0;

  const mediaCache = new Set();

  /* ---------------------------------------------------------------
     11. PROGRESSIVE MEDIA LOADING
  --------------------------------------------------------------- */

  function prepareVideo(video, shouldLoad = false) {
    if (!video || video.dataset.loaded === 'true') return;

    const source = video.dataset.src;

    if (!source) return;

    video.src = source;
    video.dataset.loaded = 'true';

    video.preload = shouldLoad ? 'auto' : 'metadata';

    video.load();
  }

  function prepareProjectMedia(index) {
    if (index < 0 || index >= list.length) return;

    const projectIndex = list[index];

    const card = slides[projectIndex];

    if (!card) return;

    const image = $('img', card);
    const video = $('video', card);

    if (image) {
      image.loading = 'eager';
      image.decoding = 'async';

      mediaCache.add(image.src);
    }

    if (video) {
      prepareVideo(video, false);
    }
  }

  function prepareNearbyMedia(index) {
    prepareProjectMedia(index - 1);
    prepareProjectMedia(index);
    prepareProjectMedia(index + 1);
  }

  function warmImages() {
    const images = PROJECTS.filter(
      (project) => project.type === 'image'
    );

    let index = 0;

    function loadNext() {
      if (index >= images.length || document.hidden) return;

      const project = images[index++];

      const image = new Image();

      image.decoding = 'async';
      image.src = project.media;

      if (image.decode) {
        image.decode().catch(() => {});
      }

      if ('requestIdleCallback' in window) {
        requestIdleCallback(loadNext, { timeout: 1500 });
      } else {
        setTimeout(loadNext, 250);
      }
    }

    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadNext, { timeout: 1500 });
    } else {
      setTimeout(loadNext, 1200);
    }
  }

  warmImages();

  /* ---------------------------------------------------------------
     12. CAROUSEL RENDERING
  --------------------------------------------------------------- */

  const filterFor = () =>
    filterBtns.find((button) => button.classList.contains('on'))
      ?.dataset.filter || 'all';

  function render() {
    if (!slides.length || !list.length) return;

    const cardW = slides[0].offsetWidth || 300;

    const radius = cardW * 2.1;
    const step = 0.47;

    list.forEach((projectIndex, index) => {
      const element = slides[projectIndex];

      const offset = index - pos;
      const absoluteOffset = Math.abs(offset);

      const angle =
        clamp(offset, -3.4, 3.4) * step * spread;

      const x = Math.sin(angle) * radius;
      const z = (Math.cos(angle) - 1) * radius;

      const y =
        absoluteOffset * absoluteOffset * 8 * spread;

      const rotation = (-angle * 180) / Math.PI;

      const opacity =
        clamp(
          1 - Math.max(0, absoluteOffset - 0.55) * 0.34,
          0,
          1
        ) *
        clamp(spread * 1.6, 0, 1);

      element.style.transform =
        `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotation.toFixed(2)}deg)`;

      element.style.opacity = opacity.toFixed(3);

      element.style.zIndex =
        String(100 - Math.round(absoluteOffset * 10));

      element.style.setProperty(
        '--shade',
        Math.min(0.72, absoluteOffset * 0.24).toFixed(3)
      );

      element.style.pointerEvents =
        absoluteOffset > 3.4 || opacity < 0.02
          ? 'none'
          : 'auto';
    });

    syncActive(false);
  }

  function tick() {
    const difference = target - pos;

    if (!dragging) {
      pos += difference * (reduce ? 1 : 0.11);
    }

    spread +=
      (spreadTarget - spread) * (reduce ? 1 : 0.075);

    render();

    if (
      dragging ||
      Math.abs(difference) > 0.0008 ||
      Math.abs(spreadTarget - spread) > 0.002
    ) {
      raf = requestAnimationFrame(tick);
    } else {
      pos = target;
      spread = spreadTarget;

      render();

      raf = 0;
    }
  }

  function kick() {
    if (!raf) {
      raf = requestAnimationFrame(tick);
    }
  }

  /* ---------------------------------------------------------------
     13. ACTIVE PROJECT VIDEO PLAYBACK
  --------------------------------------------------------------- */

  function playActive() {
    slides.forEach((element, projectIndex) => {
      const video = $('video', element);

      if (!video) return;

      const isActive =
        list[active] === projectIndex &&
        stageVisible &&
        !reduce &&
        !document.hidden;

      if (isActive) {
        prepareVideo(video, true);

        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    if (active >= 0) {
      prepareNearbyMedia(active);
    }
  }

  /* ---------------------------------------------------------------
     14. PROJECT DETAILS
  --------------------------------------------------------------- */

  function fillDetail(index) {
    if (!list.length) return;

    const project = PROJECTS[list[index]];

    if (!project) return;

    const kind = KINDS[project.cat];

    if (dKind) {
      dKind.style.setProperty('--dot', kind.dot);
      dKind.innerHTML = `<i></i>${kind.label}`;
    }

    setText(dTitle, project.title);
    setText(dDesc, project.desc);

    if (dTags) {
      dTags.innerHTML = tagList(project.tags);
    }

    if (dLink) {
      if (project.link) {
        dLink.href = project.link;
        dLink.hidden = false;
      } else {
        dLink.hidden = true;
      }
    }

    if (pcount) {
      pcount.innerHTML =
        `<b>${String(index + 1).padStart(2, '0')}</b> / ` +
        `${String(list.length).padStart(2, '0')}`;
    }
  }

  function syncActive(force) {
    if (!list.length) return;

    const index = clamp(
      Math.round(pos),
      0,
      list.length - 1
    );

    if (index === active && !force) return;

    const first = active === -1;

    active = index;

    slides.forEach((element, projectIndex) => {
      const position = list.indexOf(projectIndex);

      element.tabIndex =
        list[index] === projectIndex ? 0 : -1;

      element.setAttribute(
        'aria-label',
        position >= 0
          ? `${PROJECTS[projectIndex].title}, ${position + 1} of ${list.length}`
          : PROJECTS[projectIndex].title
      );
    });

    if (ticksEl) {
      $$('button', ticksEl).forEach((button, i) => {
        button.classList.toggle('on', i === index);
        button.setAttribute(
          'aria-current',
          i === index ? 'true' : 'false'
        );
      });
    }

    clearTimeout(swapTimer);

    if (first || reduce || !detail) {
      fillDetail(index);
    } else {
      detail.classList.add('swap');

      swapTimer = setTimeout(() => {
        fillDetail(active);
        detail.classList.remove('swap');
      }, 170);
    }

    playActive();
  }

  /* ---------------------------------------------------------------
     15. PROJECT NAVIGATION
  --------------------------------------------------------------- */

  function buildTicks() {
    if (!ticksEl) return;

    ticksEl.innerHTML = list.map(
      (projectIndex) => `
        <button
          type="button"
          aria-label="Go to ${esc(PROJECTS[projectIndex].title)}"
          title="${esc(PROJECTS[projectIndex].title)}">
        </button>
      `
    ).join('');

    $$('button', ticksEl).forEach((button, index) => {
      listen(button, 'click', () => go(index, true));
    });
  }

  function go(index, absolute = false) {
    if (!list.length) return;

    target = clamp(
      absolute
        ? index
        : Math.round(target) + index,
      0,
      list.length - 1
    );

    kick();
  }

  function setFilter(filter) {
    if (!slides.length) return;

    list = PROJECTS
      .map((_, index) => index)
      .filter((index) =>
        filter === 'all' ||
        PROJECTS[index].cat === filter
      );

    slides.forEach((element, index) => {
      element.hidden = !list.includes(index);
    });

    pos = 0;
    target = 0;
    active = -1;

    spread = reduce ? 1 : 0;
    spreadTarget = 1;

    buildTicks();

    render();
    syncActive(true);
    kick();
  }

  filterBtns.forEach((button) => {
    listen(button, 'click', () => {
      filterBtns.forEach((other) => {
        const selected = other === button;

        other.classList.toggle('on', selected);

        other.setAttribute(
          'aria-selected',
          String(selected)
        );
      });

      moveFilter();
      setFilter(button.dataset.filter || 'all');
    });
  });

  function moveFilter() {
    const selected = filterBtns.find(
      (button) => button.classList.contains('on')
    );

    if (!selected || !filterInd) return;

    filterInd.style.width =
      `${selected.offsetWidth}px`;

    filterInd.style.transform =
      `translateX(${selected.offsetLeft}px)`;
  }

  listen(window, 'resize', () => {
    moveFilter();
    render();
    moveRail();
  });

  listen(window, 'load', moveFilter);

  moveFilter();

  /* ---------------------------------------------------------------
     16. CAROUSEL VISIBILITY
  --------------------------------------------------------------- */

  if (stage) {
    observe(
      [stage],
      (entries) => {
        entries.forEach((entry) => {
          stageVisible = entry.isIntersecting;

          if (entry.isIntersecting) {
            if (spreadTarget < 1) {
              spreadTarget = 1;
            }

            kick();
          }

          if (!stageVisible) {
            slides.forEach((element) => {
              const video = $('video', element);
              video?.pause();
            });
          }

          playActive();
        });
      },
      { threshold: 0.25 }
    );
  }

  if (!reduce) {
    spreadTarget = 0;
  }

  /* ---------------------------------------------------------------
     17. TOUCH & MOUSE SWIPING
  --------------------------------------------------------------- */

  let sx = 0;
  let spos = 0;
  let moved = 0;

  let lastX = 0;
  let lastT = 0;

  let vel = 0;
  let downSlide = null;

  const stepPx = () =>
    (slides[0]?.offsetWidth || 300) * 0.62;

  if (stage) {
    stage.style.touchAction = 'pan-y';

    listen(stage, 'pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      if (!list.length) return;

      dragging = true;

      sx = lastX = event.clientX;
      spos = pos;

      moved = 0;
      vel = 0;

      lastT = performance.now();

      downSlide = event.target.closest('.slide3d');

      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture may not be available.
      }

      stage.classList.add('drag');

      kick();
    });

    listen(stage, 'pointermove', (event) => {
      if (!dragging) return;

      const dx = event.clientX - sx;

      moved = Math.max(moved, Math.abs(dx));

      pos = clamp(
        spos - dx / stepPx(),
        -0.35,
        list.length - 0.65
      );

      const now = performance.now();

      vel =
        ((lastX - event.clientX) / stepPx()) /
        Math.max(1, now - lastT) * 16;

      lastX = event.clientX;
      lastT = now;
    });

    function endDrag() {
      if (!dragging) return;

      dragging = false;

      stage.classList.remove('drag');

      if (moved < 6 && downSlide) {
        const index = list.indexOf(
          Number(downSlide.dataset.i)
        );

        if (
          index === Math.round(target) &&
          index === active
        ) {
          openLb(list[active]);
        } else if (index >= 0) {
          go(index, true);
        }
      } else {
        target = clamp(
          Math.round(pos + vel * 7),
          0,
          list.length - 1
        );
      }

      downSlide = null;

      kick();
    }

    listen(stage, 'pointerup', endDrag);
    listen(stage, 'pointercancel', endDrag);
    listen(stage, 'lostpointercapture', endDrag);

    /* Trackpad horizontal scrolling */

    let wheelAcc = 0;
    let wheelLock = 0;

    listen(stage, 'wheel', (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) {
        return;
      }

      event.preventDefault();

      wheelAcc += event.deltaX;

      const now = performance.now();

      if (
        Math.abs(wheelAcc) > 50 &&
        now - wheelLock > 260
      ) {
        go(Math.sign(wheelAcc));

        wheelAcc = 0;
        wheelLock = now;
      }
    }, { passive: false });

    listen(stage, 'mouseenter', () => {
      stage.dataset.hover = '1';
    });

    listen(stage, 'mouseleave', () => {
      delete stage.dataset.hover;
    });

    listen(stage, 'keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        go(1);
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        go(-1);
      }

      if (
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();

        if (active >= 0) {
          openLb(list[active]);
        }
      }
    });
  }

  /* ---------------------------------------------------------------
     18. PROJECT BUTTONS
  --------------------------------------------------------------- */

  listen($('#prev'), 'click', () => go(-1));
  listen($('#next'), 'click', () => go(1));

  listen(dOpen, 'click', () => {
    if (active >= 0) {
      openLb(list[active]);
    }
  });

  /* ---------------------------------------------------------------
     19. INITIALISE CAROUSEL
  --------------------------------------------------------------- */

  if (slides.length) {
    setFilter('all');

    if (!reduce) {
      spread = 0;
      spreadTarget = 0;
    }
  }

  /* ---------------------------------------------------------------
     20. LIGHTBOX
  --------------------------------------------------------------- */

  const lb = $('#lb');
  const lbMedia = $('#lb-media');

  const lbKind = $('#lb-kind');
  const lbTitle = $('#lb-title');
  const lbDesc = $('#lb-desc');
  const lbTags = $('#lb-tags');

  const lbLink = $('#lb-link');
  const lbCount = $('#lb-count');

  const lbClose = $('#lb-close');
  const lbPrev = $('#lb-prev');
  const lbNext = $('#lb-next');

  let lbPos = 0;
  let lbList = [];

  let lastFocus = null;
  let previousOverflow = '';

  function showProject(index) {
    if (!lbList.length || !lbMedia) return;

    lbPos =
      (index + lbList.length) % lbList.length;

    const project = PROJECTS[lbList[lbPos]];
    const kind = KINDS[project.cat];

    lbMedia.innerHTML =
      project.type === 'video'
        ? `
          <video
            src="${esc(project.media)}"
            controls
            autoplay
            muted
            loop
            playsinline
            preload="auto">
          </video>
        `
        : `
          <img
            src="${esc(project.media)}"
            alt="${esc(project.title)}"
            loading="eager"
            decoding="async">
        `;

    if (lbKind) {
      lbKind.style.setProperty('--dot', kind.dot);
      lbKind.innerHTML = `<i></i>${kind.label}`;
    }

    setText(lbTitle, project.title);
    setText(lbDesc, project.desc);

    if (lbTags) {
      lbTags.innerHTML = tagList(project.tags);
    }

    setText(
      lbCount,
      `${lbPos + 1} / ${lbList.length}`
    );

    if (lbLink) {
      if (project.link) {
        lbLink.href = project.link;
        lbLink.hidden = false;
      } else {
        lbLink.hidden = true;
      }
    }
  }

  function openLb(index) {
    if (!lb || !lbMedia || !list.length) return;

    const selectedIndex = list.indexOf(index);

    if (selectedIndex < 0) return;

    lbList = list.slice();

    lastFocus = document.activeElement;

    previousOverflow = document.body.style.overflow;

    showProject(selectedIndex);

    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';

    slides.forEach((element) => {
      const video = $('video', element);
      video?.pause();
    });

    lbClose?.focus({ preventScroll: true });
  }

  function closeLb() {
    if (!lb || !lb.classList.contains('open')) return;

    lb.classList.remove('open');

    lb.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = previousOverflow;

    const lightboxVideo = $('video', lbMedia);
    lightboxVideo?.pause();

    setTimeout(() => {
      if (!lb.classList.contains('open') && lbMedia) {
        lbMedia.innerHTML = '';
      }
    }, 500);

    if (lastFocus?.isConnected) {
      lastFocus.focus({ preventScroll: true });
    }

    playActive();
  }

  listen(lbClose, 'click', closeLb);

  listen(lbPrev, 'click', () => {
    showProject(lbPos - 1);
  });

  listen(lbNext, 'click', () => {
    showProject(lbPos + 1);
  });

  listen(lb, 'click', (event) => {
    if (event.target === lb) {
      closeLb();
    }
  });

  /* ---------------------------------------------------------------
     21. LIGHTBOX KEYBOARD ACCESSIBILITY
  --------------------------------------------------------------- */

  listen(document, 'keydown', (event) => {
    if (lb?.classList.contains('open')) {
      if (event.key === 'Escape') {
        closeLb();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showProject(lbPos + 1);
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showProject(lbPos - 1);
      }

      if (event.key === 'Tab') {
        const focusable = $$(
          'button:not([disabled]), a[href]:not([hidden])',
          lb
        ).filter((element) => element.offsetParent !== null);

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }

      return;
    }

    if (stage?.dataset.hover) {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    }
  });

  /* ---------------------------------------------------------------
     22. SKILLS ORBIT — RESPONSIVE SCALING
  --------------------------------------------------------------- */

  const orbitWrap = $('#orbit-wrap');
  const orbit = $('#orbit');

  function fitOrbit() {
    if (!orbitWrap || !orbit || !orbitWrap.parentElement) {
      return;
    }

    const availableWidth =
      orbitWrap.parentElement.clientWidth;

    const scale = clamp(
      availableWidth / 600,
      0.45,
      1.08
    );

    orbit.style.setProperty(
      '--k',
      scale.toFixed(3)
    );

    orbitWrap.style.height =
      `${600 * scale}px`;
  }

  if (orbitWrap && orbit) {
    if ('ResizeObserver' in window) {
      const orbitObserver = new ResizeObserver(fitOrbit);

      orbitObserver.observe(orbitWrap.parentElement);
    } else {
      listen(window, 'resize', fitOrbit);
    }

    fitOrbit();
  }

  /* ---------------------------------------------------------------
     23. CONTACT — COPY EMAIL
  --------------------------------------------------------------- */

  const copyBtn = $('#copy-email');

  listen(copyBtn, 'click', async () => {
    const email = 'chukwuamaka.nwachukwu@gmail.com';

    const label = $('span', copyBtn);

    if (!label) return;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }

      await navigator.clipboard.writeText(email);

      label.textContent = 'Copied!';
    } catch {
      const textarea = document.createElement('textarea');

      textarea.value = email;

      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';

      document.body.appendChild(textarea);

      textarea.select();

      let copied = false;

      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }

      label.textContent = copied
        ? 'Copied!'
        : 'Press Ctrl+C';

      textarea.remove();
    }

    setTimeout(() => {
      label.textContent = 'Copy email';
    }, 1800);
  });

  /* ---------------------------------------------------------------
     24. CURRENT YEAR
  --------------------------------------------------------------- */

  setText($('#year'), new Date().getFullYear());

  /* ---------------------------------------------------------------
     25. PAUSE BACKGROUND ANIMATIONS WHEN TAB IS HIDDEN
  --------------------------------------------------------------- */

  listen(document, 'visibilitychange', () => {
    if (document.hidden) {
      clearInterval(slideTimer);
      clearTimeout(roleTimer);

      slides.forEach((element) => {
        const video = $('video', element);
        video?.pause();
      });

      return;
    }

    if (stageVisible) {
      playActive();
    }

    if (!reduce && stageHero && frame) {
      setSlides(ROLES[roleIdx]);
    }

    if (!reduce && typeEl) {
      roleTimer = setTimeout(type, 300);
    }
  });

  /* ---------------------------------------------------------------
     26. FINAL REFRESH
  --------------------------------------------------------------- */

  window.addEventListener('load', () => {
    moveRail();
    moveFilter();

    if (orbitWrap && orbit) {
      fitOrbit();
    }

    render();
  });

})();
