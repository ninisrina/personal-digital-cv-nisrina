/* ==========================================================================
   Nisrina Izdihar — Digital CV · interactions
   Vanilla JS (tanpa dependency). Konten dinamis dibaca dari js/data.js
   ========================================================================== */
(() => {
  "use strict";

  const D = window.CV_DATA || { profile: {}, social: {}, projects: [], certificates: [], gallery: [] };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, cls = "") => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* ignore */ } }
  };

  /* ---------------------------------------------------------------- Theme */
  const root = document.documentElement;
  const THEME_KEY = "nisrina-cv-theme";
  const savedTheme = store.get(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;
  $("#theme-toggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set(THEME_KEY, next);
  });

  /* ------------------------------------------------------------ Year/etc. */
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------------------------------------------------------- Toast helper */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 2200);
  }

  /* -------------------------------------------------------- Social links */
  (function renderSocials() {
    const defs = [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["github", "GitHub"]];
    const safe = (u) => /^https?:\/\//i.test(u || "");
    const heroList = $("#hero-socials");
    const footList = $("#footer-socials");
    const grid = $("#contact-grid");
    defs.forEach(([key, label], i) => {
      const url = D.social?.[key];
      if (!safe(url)) return;
      const li = `<li><a class="social-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${icon(key)}</a></li>`;
      heroList?.insertAdjacentHTML("beforeend", li);
      footList?.insertAdjacentHTML("beforeend", li);
      let host = url;
      try { host = new URL(url).hostname.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, ""); } catch (_) { /* keep */ }
      grid?.insertAdjacentHTML("beforeend",
        `<a class="contact-card cc-link float-${"abc"[i % 3]}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-reveal>
          <span class="cc-ic">${icon(key)}</span><p class="cc-label">${label}</p><p class="cc-value">${esc(host)}</p>${icon("arrow-up-right", "cc-arrow")}
        </a>`);
    });
  })();

  /* ---------------------------------------------------- Hero split + role */
  (function heroText() {
    const title = $("[data-split]");
    if (!title) return;
    let n = 0;
    $$(".line", title).forEach((line) => {
      line.setAttribute("aria-hidden", "true");
      Array.from(line.childNodes).forEach((node) => {
        if (node.nodeType === 3) {
          const frag = document.createDocumentFragment();
          Array.from(node.textContent).forEach((ch) => {
            const s = document.createElement("span");
            s.className = "ch";
            s.style.setProperty("--i", n++);
            s.textContent = ch;
            frag.appendChild(s);
          });
          node.replaceWith(frag);
        } else if (node.nodeType === 1) {
          node.classList.add("ch");
          node.style.setProperty("--i", n);
          n += 3;
        }
      });
    });
    title.style.setProperty("--count", n);

    const rot = $("#role-rotator");
    if (rot && !reduceMotion) {
      const roles = ["Network Enthusiast", "CCNA Learner", "Event Leader", "Broadcast Director"];
      let k = 0;
      setInterval(() => {
        rot.classList.add("is-out");
        setTimeout(() => {
          k = (k + 1) % roles.length;
          rot.textContent = roles[k];
          rot.classList.remove("is-out");
        }, 350);
      }, 2800);
    }
  })();

  /* ---------------------------------------------------------- Mobile menu */
  const navLinks = $("#nav-links");
  const menuBtn = $("#menu-toggle");
  function setMenu(open) {
    navLinks?.classList.toggle("is-open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
    menuBtn?.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    const use = $("use", menuBtn);
    if (use) use.setAttribute("href", open ? "#i-x" : "#i-menu");
  }
  menuBtn?.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (navLinks?.classList.contains("is-open") && !e.target.closest(".nav")) setMenu(false);
  });

  /* -------------------------------------- Active nav + indicator + progress */
  const sectionMap = { home: "home", about: "about", education: "about", skills: "skills", experience: "experience", projects: "projects", achievements: "achievements", gallery: "achievements", contact: "contact" };
  const sections = Object.keys(sectionMap).map((id) => document.getElementById(id)).filter(Boolean);
  const indicator = $("#nav-indicator");
  const linkEls = $$("[data-nav]", navLinks);
  let activeKey = "";

  function moveIndicator(key) {
    const a = linkEls.find((l) => l.dataset.nav === key);
    linkEls.forEach((l) => { l.classList.toggle("is-active", l === a); if (l === a) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
    if (!indicator) return;
    if (!a) { indicator.style.opacity = 0; return; }
    indicator.style.opacity = 1;
    indicator.style.width = a.offsetWidth + "px";
    indicator.style.transform = `translateX(${a.offsetLeft}px)`;
  }

  const progress = $("#scroll-progress");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;

      let current = "home";
      const probe = y + window.innerHeight * 0.38;
      sections.forEach((s) => { if (s.offsetTop <= probe) current = s.id; });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = "contact";
      const key = sectionMap[current];
      if (key !== activeKey) { activeKey = key; moveIndicator(key); }

      if (!reduceMotion) parallax();
      ticking = false;
    });
  }

  /* -------------------------------------------------------------- Parallax */
  const pxEls = $$("[data-speed]");
  function parallax() {
    const vh = window.innerHeight;
    const k = window.innerWidth < 700 ? 0.5 : 1;
    pxEls.forEach((el) => {
      const host = el.parentElement;
      const r = host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const d = r.top + r.height / 2 - vh / 2;
      el.style.translate = `0 ${(-d * parseFloat(el.dataset.speed) * k).toFixed(1)}px`;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { moveIndicator(activeKey); onScroll(); });
  window.addEventListener("load", () => { moveIndicator(activeKey); onScroll(); });
  onScroll();

  /* ------------------------------------------------------- Scroll reveal */
  let revealIO = null;
  function observeReveals(scope = document) {
    const els = $$("[data-reveal]", scope);
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => { e.classList.add("is-in"); }); return; }
    revealIO = revealIO || new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("is-in");
        revealIO.unobserve(el);
        /* lepas atribut setelah transisi selesai agar hover/tilt tidak tertimpa */
        setTimeout(() => el.removeAttribute("data-reveal"), 1300);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => revealIO.observe(e));
  }

  /* -------------------------------------------------- Counters + GPA ring */
  function setupCounters() {
    const els = $$("[data-count]");
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      const fmt = (v) => pre + v.toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (reduceMotion) { el.textContent = fmt(target); return; }
      const t0 = performance.now();
      const dur = 1500;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const gpa = $("#gpa-bar");
    if (!("IntersectionObserver" in window)) { els.forEach(run); gpa?.setAttribute("stroke-dashoffset", "12.5"); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        if (en.target === gpa) gpa.setAttribute("stroke-dashoffset", "12.5"); /* 3,50 / 4,00 = 87,5% */
        else run(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.5 });
    els.forEach((e) => io.observe(e));
    if (gpa) io.observe(gpa);
  }

  /* ------------------------------------------------------------------ Tilt */
  function setupTilt(scope = document) {
    if (!finePointer || reduceMotion) return;
    $$(".tilt", scope).forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------------------------------------------------------------- Modals */
  let lastFocus = null;
  function openModal(m) {
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    body.classList.add("modal-open");
    (m.querySelector(".modal-close") || m).focus({ preventScroll: true });
  }
  function closeModal(m) {
    if (!m || m.hidden) return;
    m.hidden = true;
    if (!$$(".modal:not([hidden])").length) body.classList.remove("modal-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  $$(".modal").forEach((m) => {
    $$("[data-close]", m).forEach((b) => b.addEventListener("click", () => closeModal(m)));
  });
  document.addEventListener("keydown", (e) => {
    const open = $$(".modal:not([hidden])").pop();
    if (!open) { if (e.key === "Escape") setMenu(false); return; }
    if (e.key === "Escape") { closeModal(open); return; }
    if (open.id === "lightbox") {
      if (e.key === "ArrowRight") lbStep(1);
      if (e.key === "ArrowLeft") lbStep(-1);
    }
    if (e.key === "Tab") { /* focus trap sederhana */
      const f = $$("button:not([hidden]), a[href], input, select, textarea", open).filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------- Lightbox */
  const lb = $("#lightbox");
  const lbMedia = $("#lb-media");
  const lbCap = $("#lb-caption");
  const lbCount = $("#lb-count");
  const lbPrev = $("#lb-prev");
  const lbNext = $("#lb-next");
  let lbItems = [];
  let lbIndex = 0;

  function lbRender() {
    const it = lbItems[lbIndex];
    if (!it) return;
    if (it.img) {
      lbMedia.innerHTML = `<img src="${esc(it.img)}" alt="${esc(it.title)}" />`;
    } else {
      lbMedia.innerHTML = `<div class="lb-card tone-${esc(it.tone || "c")}">
        <div><span class="lb-ic">${icon(it.icon || "award", "lb-ic-svg")}</span></div>
        <div><p class="lb-kicker">${esc(it.kicker || "")}</p><p class="lb-title">${esc(it.title)}</p></div>
        <p class="lb-sub">${esc(it.sub || "")}</p></div>`;
      const c = $(".lb-card", lbMedia);
      c.style.cssText = "";
    }
    lbCap.innerHTML = `${esc(it.title)}${it.sub ? `<small>${esc(it.sub)}</small>` : ""}`;
    lbCount.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    const many = lbItems.length > 1;
    lbPrev.hidden = lbNext.hidden = !many;
  }
  function lbStep(d) {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
    lbRender();
  }
  function openLightbox(items, index) {
    lbItems = items;
    lbIndex = index;
    lbRender();
    openModal(lb);
  }
  lbPrev?.addEventListener("click", () => lbStep(-1));
  lbNext?.addEventListener("click", () => lbStep(1));
  let touchX = null;
  lb?.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb?.addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* -------------------------------------------------------------- Projects */
  const projGrid = $("#project-grid");
  const detail = $("#detail-modal");

  function projThumb(p) {
    if (p.images && p.images[0]) return `<img src="${esc(p.images[0])}" alt="" loading="lazy" />`;
    return `<div class="proj-art"><span class="ring r1"></span><span class="ring r2"></span>${icon(p.icon || "layers", "big-ic")}</div>`;
  }
  function renderProjects() {
    if (!projGrid) return;
    projGrid.innerHTML = D.projects.map((p, i) => `
      <article class="proj-card sz-${esc(p.size)} tone-${esc(p.tone)}${p.images && p.images[0] ? " has-photo" : ""}" data-cat="${esc(p.category)}" data-id="${esc(p.id)}" data-reveal style="--d:${(i % 3) * 0.08}s">
        <div class="proj-thumb"${p.pos ? ` style="--pos:${esc(p.pos)}"` : ""}>${projThumb(p)}</div>
        <span class="proj-num">0${i + 1}</span>
        <div class="proj-body">
          <div class="proj-top"><span class="proj-cat">${esc(p.catLabel)}</span><span class="proj-year">${esc(p.year)}</span>${p.images && p.images.length > 1 ? `<span class="proj-count">${icon("camera")}${p.images.length}</span>` : ""}</div>
          <h3>${esc(p.title)}</h3>
          <p class="proj-sum">${esc(p.summary)}</p>
          <div class="pill-row">${p.tags.slice(0, 4).map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
          <button type="button" class="proj-more" data-open="${esc(p.id)}"><span>View Details</span><span class="arr">${icon("arrow-up-right")}</span></button>
        </div>
      </article>`).join("");
  }
  function openProject(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    $("#detail-hero").innerHTML = p.images && p.images[0]
      ? `<img src="${esc(p.images[0])}" alt="${esc(p.title)}"${p.heroPos ? ` style="--pos:${esc(p.heroPos)}"` : ""} />`
      : `<div class="proj-art tone-${esc(p.tone)}"><span class="ring r1"></span><span class="ring r2"></span>${icon(p.icon || "layers", "big-ic")}</div>`;
    $("#detail-kicker").textContent = `${p.catLabel} · ${p.year}`;
    $("#detail-title").textContent = p.title;
    $("#detail-summary").textContent = p.summary;
    $("#detail-points").innerHTML = p.details.map((d) => `<li>${esc(d)}</li>`).join("");
    $("#detail-tags").innerHTML = p.tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("");
    const g = $("#detail-gallery");
    g.innerHTML = (p.images || []).map((src, i) => `<button type="button" data-i="${i}" aria-label="Perbesar gambar ${i + 1}"><img src="${esc(src)}" alt="${esc(p.title)} ${i + 1}" loading="lazy" /></button>`).join("");
    $$("button", g).forEach((b) => b.addEventListener("click", () => {
      openLightbox(p.images.map((src, i) => ({ img: src, title: `${p.title} (${i + 1})` })), +b.dataset.i);
    }));
    $("#detail-actions").innerHTML = p.lab ? `<button type="button" class="btn btn-primary" id="open-lab-from-detail"><span>Open Subnet Lab</span>${icon("arrow-right")}</button>` : "";
    $("#open-lab-from-detail")?.addEventListener("click", () => { closeModal(detail); openLab(); });
    openModal(detail);
  }
  projGrid?.addEventListener("click", (e) => {
    const card = e.target.closest(".proj-card");
    if (card) openProject(card.dataset.id);
  });

  function setupFilter(containerSel, itemSel, gridEl) {
    const wrap = $(containerSel);
    if (!wrap) return;
    $$(".filter", wrap).forEach((btn) => btn.addEventListener("click", () => {
      $$(".filter", wrap).forEach((b) => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      $$(itemSel).forEach((it) => it.classList.toggle("is-hidden", f !== "all" && it.dataset.cat !== f));
      gridEl?.classList.toggle("is-filtered", f !== "all");
    }));
  }

  /* ---------------------------------------------------------- Certificates */
  const certGrid = $("#cert-grid");
  function renderCerts() {
    if (!certGrid) return;
    certGrid.innerHTML = D.certificates.map((c, i) => `
      <button type="button" class="cert-card ct-${i % 4}${c.image ? " has-img" : ""}" data-cat="${esc(c.group)}" data-i="${i}" data-reveal style="--d:${(i % 4) * 0.07}s" aria-label="Lihat ${esc(c.title)}">
        ${c.image
          ? `<span class="cert-media"><img class="cert-thumb" src="${esc(c.image)}" alt="" loading="lazy" /><span class="cert-ic">${icon(c.icon || "award")}</span></span>
        <span class="cert-body"><span class="cert-t">${esc(c.title)}</span>
        <span class="cert-i"><span>${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</span><span class="zoom">${icon("zoom")}</span></span></span>`
          : `<span class="cert-ic">${icon(c.icon || "award")}</span>
        <span class="cert-t">${esc(c.title)}</span>
        <span class="cert-i"><span>${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</span><span class="zoom">${icon("zoom")}</span></span>`}
      </button>`).join("");
    certGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".cert-card");
      if (!card) return;
      const visible = $$(".cert-card:not(.is-hidden)", certGrid);
      const items = visible.map((el) => {
        const c = D.certificates[+el.dataset.i];
        return { img: c.image, title: c.title, sub: [c.issuer, c.year].filter(Boolean).join(" · "), kicker: c.group === "cert" ? "Sertifikat" : "Organisasi & Kegiatan", tone: ["a", "d", "b", "e"][+el.dataset.i % 4], icon: c.icon };
      });
      openLightbox(items, visible.indexOf(card));
    });
  }

  /* ------------------------------------------------- Timeline photo strips */
  $$(".tl-photos").forEach((wrap) => {
    const btns = $$("button", wrap);
    btns.forEach((b, i) => b.addEventListener("click", () => {
      openLightbox(btns.map((x) => ({ img: x.dataset.src, title: x.dataset.title || "", sub: x.dataset.sub || "", kicker: "Dokumentasi" })), i);
    }));
  });

  /* --------------------------------------------------------------- Gallery */
  const galGrid = $("#gallery-grid");
  function renderGallery() {
    if (!galGrid) return;
    galGrid.innerHTML = D.gallery.map((g, i) => `
      <button type="button" class="g-item sh-${esc(g.shape)} tone-${esc(g.tone)}${g.img ? "" : " has-card"}" data-i="${i}" data-reveal style="--d:${(i % 3) * 0.08}s" aria-label="Perbesar: ${esc(g.caption)}"${g.pos ? ` style="--pos:${esc(g.pos)}"` : ""}>
        ${g.img
          ? `<img src="${esc(g.img)}" alt="${esc(g.caption)}" loading="lazy" />`
          : `<span class="g-card"><span class="g-year">${esc(g.year)}</span>${icon(g.icon || "camera", "g-ic")}</span>`}
        <span class="g-cap"><strong>${esc(g.caption)}</strong><small>${esc(g.tag)}${g.year && g.img ? " · " + esc(g.year) : ""}</small></span>
      </button>`).join("");
    galGrid.addEventListener("click", (e) => {
      const b = e.target.closest(".g-item");
      if (!b) return;
      const items = D.gallery.map((g) => ({ img: g.img, title: g.caption, sub: [g.tag, g.year].filter(Boolean).join(" · "), kicker: "Dokumentasi", tone: g.tone, icon: g.icon }));
      openLightbox(items, +b.dataset.i);
    });
  }

  /* ------------------------------------------------------------ Subnet Lab */
  const lab = $("#lab-modal");
  const ipInput = $("#lab-ip");
  const pfInput = $("#lab-prefix");
  const labErr = $("#lab-error");
  const labBits = $("#lab-bits");
  const labRes = $("#lab-results");

  const parseIp = (s) => {
    const m = String(s).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (!m) return null;
    const o = m.slice(1).map(Number);
    if (o.some((n) => n > 255)) return null;
    return ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
  };
  const toIp = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");

  function calcSubnet() {
    let ipStr = ipInput.value;
    if (ipStr.includes("/")) { /* dukung input gaya 192.168.1.1/24 */
      const [a, b] = ipStr.split("/");
      ipStr = a.trim();
      if (/^\d+$/.test(b.trim())) pfInput.value = b.trim();
      ipInput.value = ipStr;
    }
    const ip = parseIp(ipStr);
    const p = Number(pfInput.value);
    if (ip === null || pfInput.value === "" || !Number.isInteger(p) || p < 0 || p > 32) {
      labErr.hidden = false;
      labErr.textContent = ip === null ? "Alamat IPv4 tidak valid. Contoh: 192.168.10.37" : "Prefix harus bilangan bulat 0–32.";
      labBits.innerHTML = ""; labRes.innerHTML = "";
      return;
    }
    labErr.hidden = true;
    const mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0;
    const wild = (~mask) >>> 0;
    const net = (ip & mask) >>> 0;
    const bc = (net | wild) >>> 0;
    const total = Math.pow(2, 32 - p);
    const usable = p >= 31 ? (p === 31 ? 2 : 1) : total - 2;
    const first = p >= 31 ? net : net + 1;
    const last = p >= 31 ? bc : bc - 1;
    const o1 = ip >>> 24;
    const cls = o1 < 128 ? "A" : o1 < 192 ? "B" : o1 < 224 ? "C" : o1 < 240 ? "D (Multicast)" : "E (Reserved)";
    const o2 = (ip >>> 16) & 255;
    const type = o1 === 10 || (o1 === 172 && o2 >= 16 && o2 <= 31) || (o1 === 192 && o2 === 168) ? "Private (RFC 1918)"
      : o1 === 127 ? "Loopback" : o1 === 169 && o2 === 254 ? "Link-local (APIPA)" : o1 >= 224 && o1 < 240 ? "Multicast" : "Public";

    let bits = "";
    for (let i = 0; i < 4; i++) {
      let s = "";
      for (let j = 0; j < 8; j++) {
        const k = i * 8 + j;
        const bit = (ip >>> (31 - k)) & 1;
        s += `<span class="${k < p ? "net" : "host"}">${bit}</span>`;
      }
      bits += `<span class="oct">${s}</span>`;
    }
    labBits.innerHTML = bits + `<span class="lab-legend"><span class="net">■</span> bit network (${p}) &nbsp; <span class="host">■</span> bit host (${32 - p})</span>`;

    const rows = [
      ["Network Address", toIp(net)], ["Broadcast Address", toIp(bc)],
      ["Subnet Mask", `${toIp(mask)} (/${p})`], ["Wildcard Mask", toIp(wild)],
      ["First Usable Host", toIp(first)], ["Last Usable Host", toIp(last)],
      ["Usable Hosts", usable.toLocaleString("id-ID")], ["Total Addresses", total.toLocaleString("id-ID")],
      ["Class", cls], ["Type", type]
    ];
    labRes.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  }
  function openLab() { openModal(lab); calcSubnet(); }
  ipInput?.addEventListener("input", calcSubnet);
  pfInput?.addEventListener("input", calcSubnet);
  $$("#lab-presets button").forEach((b) => b.addEventListener("click", () => {
    ipInput.value = b.dataset.ip; pfInput.value = b.dataset.p; calcSubnet();
  }));

  /* ------------------------------------------------------ Copy + Contact */
  $("#copy-email-btn")?.addEventListener("click", async (e) => {
    const text = e.currentTarget.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch (__) { /* ignore */ }
      t.remove();
    }
    toast("Email disalin ✦");
  });

  const form = $("#contact-form");
  const feedback = $("#form-feedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = ["sender-name", "sender-subject", "sender-message"].map((id) => document.getElementById(id));
    let ok = true;
    fields.forEach((f) => { const bad = !f.value.trim(); f.classList.toggle("is-invalid", bad); if (bad) ok = false; });
    if (!ok) { feedback.textContent = "Harap isi nama, subjek, dan pesan terlebih dahulu."; return; }
    const [name, subject, message] = fields.map((f) => f.value.trim());
    const mail = D.profile.email || "nsrnizdihar@gmail.com";
    const text = `${message}\n\n— ${name}`;
    feedback.textContent = "Membuka aplikasi email Anda…";
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  });
  $$("#contact-form input, #contact-form textarea").forEach((f) => f.addEventListener("input", () => f.classList.remove("is-invalid")));

  /* ------------------------------------------------------------------ Init */
  renderProjects();
  renderCerts();
  renderGallery();
  setupFilter("#project-filters", ".proj-card", projGrid);
  setupFilter("#cert-filters", ".cert-card", null);
  observeReveals();
  setupCounters();
  setupTilt();
})();
