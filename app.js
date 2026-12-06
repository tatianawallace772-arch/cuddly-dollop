/* =========================================================
   buffy.gallery — collection data + interactions
   ========================================================= */

const WORKS = [
  {
    slug: "hello",
    title: "Hello, I'm Buffy",
    room: "silly",
    year: "2026",
    desc: "The self-portrait. One arm up, one optimistic antenna, zero anxiety. This is the Buffy the brochure promises: friendly, free, and completely unlimited.",
  },
  {
    slug: "hotfix",
    title: "Hotfix Incoming",
    room: "grind",
    year: "2026",
    desc: "Production is down, so Buffy is on fire — literally, then metaphorically, then literally again. Note the determined little face and the blue worried droplets catching up from behind.",
  },
  {
    slug: "desk",
    title: "Studio Apartment",
    room: "grind",
    year: "2026",
    desc: "A tiny wooden desk, a miniature laptop, a mug the size of his head. Buffy works from home, which is to say he works from inside a render of a very nice beige room.",
  },
  {
    slug: "sleep",
    title: "Recharging",
    room: "soft",
    year: "2026",
    desc: "Off the clock. Buffy curls up under a knitted moss blanket and lets the antenna droop. Even a free and unlimited assistant needs eight hours of absolutely nothing.",
  },
  {
    slug: "curl",
    title: "Gains",
    room: "silly",
    year: "2026",
    desc: "A single chrome dumbbell, a red gym mat, and a level of pride usually reserved for much larger creatures. Buffy the mascot has decided to become Buffy the buff guy. Give him a minute.",
  },
  {
    slug: "tacos",
    title: "Dinner Is Served",
    room: "silly",
    year: "2026",
    desc: "He said 'get me tacos for tonight' and then, being helpful, got them himself. Eyes closed, lettuce airborne, sweatband star-pinned. Delivered.",
  },
  {
    slug: "buried",
    title: "Q4",
    room: "grind",
    year: "2026",
    desc: "Somewhere under that mountain of deadlines (sorry, sticky notes) is a very small green professional. One hand remains visible for legal and morale reasons.",
  },
  {
    slug: "deadline",
    title: "2:59 PM",
    room: "grind",
    year: "2026",
    desc: "Pocket watch in hand, sneakers smoking, antenna bent by pure aerodynamic panic. The meeting starts in the next render. He will, somehow, make it.",
  },
  {
    slug: "trophy",
    title: "Number One Guy",
    room: "silly",
    year: "2026",
    desc: "A tiny golden trophy on a tiny wooden podium, celebrated with full-size confetti. He doesn't know who gave him the award. He has decided it's for everything.",
  },
  {
    slug: "ghost",
    title: "Interlude",
    room: "soft",
    year: "2026",
    desc: "Floating an inch off the ground, faint wings, looking down at a cracked eggshell with the specific guilt of someone who was only trying to help. Softest Buffy on record.",
  },
];

const ROOM_LABELS = { silly: "Silly Buffy", soft: "Soft Buffy", grind: "Grind Buffy" };

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const grid = $("#gallery-grid");
const lightbox = $("#lightbox");
const filterButtons = $$(".chip");
const resultCount = $("#result-count");

let currentOrder = WORKS.map((w, i) => i);
let activeIndex = 0;
let lastFocused = null;

/* ---------- render cards ---------- */
const pad = (n) => String(n).padStart(2, "0");
const catNum = (i) => `Cat. No. ${String(i + 1).padStart(3, "0")}`;

function renderCards() {
  grid.innerHTML = WORKS.map((w, i) => `
    <li class="card" data-room="${w.room}" data-index="${i}">
      <button class="card-btn" type="button" aria-haspopup="dialog" aria-label="Open ${w.title}">
        <span class="card-plate">
          <span class="card-img">
            <span class="card-num">${pad(i + 1)}</span>
            <img
              src="assets/img/gallery/${w.slug}-480.jpg"
              srcset="assets/img/gallery/${w.slug}-480.jpg 480w, assets/img/gallery/${w.slug}-800.jpg 800w"
              sizes="(max-width: 620px) 46vw, (max-width: 1024px) 45vw, 30vw"
              alt="${w.title}, a clay sculpture of Buffy the Freebuff mascot"
              width="480" height="600"
              loading="eager" decoding="async">
            <span class="card-note" aria-hidden="true">
              <span class="mono">${ROOM_LABELS[w.room]}</span>
              ${w.desc.split(".")[0]}.
            </span>
          </span>
        </span>
        <span class="card-placard">
          <span class="card-titles">
            <span class="card-title">${w.title}</span>
            <span class="card-room">${ROOM_LABELS[w.room]}</span>
          </span>
          <span class="card-year">${w.year}</span>
        </span>
      </button>
    </li>
  `).join("");

  $$(".card-btn", grid).forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.closest(".card").dataset.index);
      openLightbox(i);
    });
  });
}

/* ---------- filtering ---------- */
function setFilter(room, { scroll = false } = {}) {
  filterButtons.forEach((b) => {
    const on = b.dataset.filter === room;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });

  const cards = $$(".card");
  const visible = [];
  cards.forEach((card) => {
    const show = room === "all" || card.dataset.room === room;
    card.classList.toggle("is-hidden", !show);
    if (show) {
      visible.push(Number(card.dataset.index));
      card.classList.remove("is-filtered-in");
      void card.offsetWidth; // restart animation
      card.classList.add("is-filtered-in");
    }
  });

  currentOrder = visible;
  const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  resultCount.textContent = visible.length === 10 ? "Ten" : (words[visible.length] || visible.length);
  $(".empty-note").hidden = visible.length > 0;

  if (scroll) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const target = document.querySelector("#collection");
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }));
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

$$("[data-filter-jump]").forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filterJump, { scroll: true }));
});

/* keyboard 1-4 for chips */
document.addEventListener("keydown", (e) => {
  if (e.target && e.target.closest && e.target.closest("input, textarea, select")) return;
  if (lightbox && !lightbox.hidden) return;
  const idx = Number(e.key) - 1;
  if (idx >= 0 && idx < filterButtons.length) {
    setFilter(filterButtons[idx].dataset.filter);
  }
});

/* ---------- lightbox ---------- */
function renderLightbox(i) {
  const w = WORKS[i];
  activeIndex = i;
  $("#lb-img").src = `assets/img/gallery/${w.slug}-800.jpg`;
  $("#lb-img").alt = `${w.title}, a clay sculpture of Buffy the Freebuff mascot`;
  $("#lb-title").textContent = w.title;
  $("#lb-desc").textContent = w.desc;
  $("#lb-cat").textContent = catNum(i);
  $("#lb-room").textContent = ROOM_LABELS[w.room];
  $("#lb-counter").dataset.room = w.room;
  $("#lb-counter").textContent = `${pad(currentOrder.indexOf(i) + 1)} / ${pad(currentOrder.length)}`;
  const dl = $("#lb-download");
  dl.href = `assets/img/gallery/${w.slug}-800.jpg`;
  dl.setAttribute("download", `buffy-${w.slug}.jpg`);
}

function openLightbox(i) {
  const origin = i;
  lastFocused = document.activeElement;
  if (!currentOrder.includes(i)) currentOrder = WORKS.map((_, k) => k);
  activeIndex = origin;
  renderLightbox(origin);
  lightbox.hidden = false;
  document.body.classList.add("lb-open");
  requestAnimationFrame(() => $(".lb-shell").focus({ preventScroll: true }));
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("lb-open");
  if (lastFocused) lastFocused.focus({ preventScroll: true });
}

function step(dir) {
  if (!currentOrder.length) return;
  let pos = currentOrder.indexOf(activeIndex);
  pos = (pos + dir + currentOrder.length) % currentOrder.length;
  renderLightbox(currentOrder[pos]);
}

$("#lb-prev").addEventListener("click", () => step(-1));
$("#lb-next").addEventListener("click", () => step(1));
$$("[data-close]", lightbox).forEach((el) => el.addEventListener("click", closeLightbox));

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
  if (e.key === "Tab") {
    // keep focus inside the dialog
    const focusables = $$("button, a[href]", lightbox).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* swipe support */
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX == null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 44) step(dx > 0 ? -1 : 1);
  touchX = null;
});

/* ---------- download all (zip-free: sequential downloads) ---------- */
$("#download-all").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  const label = btn.querySelector(".btn-label") || btn;
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "Fetching the good ones…";
  for (const w of WORKS) {
    const a = document.createElement("a");
    a.href = `assets/img/gallery/${w.slug}-800.jpg`;
    a.download = `buffy-${w.slug}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    await new Promise((r) => setTimeout(r, 380));
  }
  btn.classList.add("is-done");
  btn.innerHTML = "Ten wallpapers, on their way ✓";
  setTimeout(() => {
    btn.disabled = false;
    btn.classList.remove("is-done");
    btn.innerHTML = original;
  }, 3600);
});

/* ---------- topbar shadow ---------- */
const topbar = $(".topbar");
const onScroll = () => topbar.classList.toggle("is-scrolled", window.scrollY > 8);
document.addEventListener("scroll", onScroll, { passive: true });

/* ---------- scroll-reveal ---------- */
const revealEls = [];
function collectReveals() {
  revealEls.length = 0;
  $$(".card, .room, .about-copy, .about-art, .visit-inner, .section-head").forEach((el) => {
    if (el.dataset.rsObserved) return;
    el.dataset.rsObserved = "1";
    el.classList.add("js-reveal");
    revealEls.push(el);
  });
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- go ---------- */
renderCards();
setFilter("all");
onScroll();
collectReveals();
