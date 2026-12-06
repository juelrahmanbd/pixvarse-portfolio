const E = document.getElementById("nav-component");
const isSolid = () => E?.getAttribute("data-nav-solid") === "true";
const N = document.querySelectorAll(".nav-contain");
let v = null;
let T = false;
let g = null;
let closeHoverTimer = null;
const CLOSE_GRACE_MS = 160;
const SCROLL_RESTORE_MS = 480;
const x = document.querySelector(".nav-desktop-wrap .nav-contain");
const M = document.querySelector(".nav-separator");
const C = document.querySelector(".nav-mega-stack");
const I = window.matchMedia("(hover: hover) and (pointer: fine)");

function G(t = document) {
  if (!I.matches) return;
  t.querySelectorAll("[data-radius-hover-list]").forEach((e) => {
    if (e.dataset.radiusHoverReady === "true") return;
    e.dataset.radiusHoverReady = "true";
    const a = Array.from(e.querySelectorAll("[data-radius-hover-item]"));
    if (!a.length) return;
    let o = 0;
    let i = 0;
    const u = () => {
      a.forEach((s) => s.classList.remove("is-hover-target"));
    };
    const l = (s) => {
      const w = e.getBoundingClientRect();
      const q = s.getBoundingClientRect();
      e.style.setProperty("--radius-hover-x", `${q.left - w.left}px`);
      e.style.setProperty("--radius-hover-y", `${q.top - w.top}px`);
      e.style.setProperty("--radius-hover-w", `${q.width}px`);
      e.style.setProperty("--radius-hover-h", `${q.height}px`);
    };
    const m = () => {
      if (o) {
        window.cancelAnimationFrame(o);
        o = 0;
      }
    };
    const d = () => {
      if (i) {
        window.clearTimeout(i);
        i = 0;
      }
    };
    const n = () => {
      m();
      d();
      delete e.dataset.radiusHoverSeen;
      e.style.setProperty("--radius-hover-duration", "100ms");
      e.style.setProperty("--radius-hover-opacity-duration", "85ms");
      e.classList.remove("is-hovering", "is-radius-hover", "is-hover-primed");
      u();
    };
    const H = () => {
      d();
      i = window.setTimeout(() => {
        i = 0;
        if (!a.some((s) => s.matches(":hover"))) n();
      }, 25);
    };
    e.addEventListener("pointerleave", n);
    e.addEventListener("pointercancel", n);
    a.forEach((s) => {
      s.addEventListener("pointerleave", H);
      s.addEventListener("pointerenter", () => {
        if (!I.matches) return;
        d();
        m();
        const w = e.dataset.radiusHoverSeen !== "true";
        u();
        if (w) {
          e.classList.add("is-hover-primed");
          e.classList.remove("is-hovering", "is-radius-hover");
          e.style.setProperty("--radius-hover-duration", "0ms");
          e.style.setProperty("--radius-hover-opacity-duration", "0ms");
          l(s);
          void e.offsetWidth;
          o = window.requestAnimationFrame(() => {
            o = 0;
            if (s.matches(":hover")) {
              e.style.setProperty("--radius-hover-duration", "330ms");
              e.style.setProperty("--radius-hover-opacity-duration", "155ms");
              e.classList.remove("is-hover-primed");
              e.classList.add("is-hovering", "is-radius-hover");
              s.classList.add("is-hover-target");
              e.dataset.radiusHoverSeen = "true";
            }
          });
          return;
        }
        e.style.setProperty("--radius-hover-duration", "230ms");
        e.style.setProperty("--radius-hover-opacity-duration", "125ms");
        l(s);
        s.classList.add("is-hover-target");
        e.classList.remove("is-hover-primed", "is-radius-hover");
        e.classList.add("is-hovering");
        e.dataset.radiusHoverSeen = "true";
      });
    });
  });
}
G();

let k = false;
function h() {
  if (isSolid()) return;
  const t = window.scrollY > 10;
  N.forEach((e) => {
    if (e === x && (v || T) && !t) {
      e.classList.add("is-scrolled");
      return;
    }
    if (e !== x && k && !t) {
      e.classList.add("is-scrolled");
      return;
    }
    e.classList.toggle("is-scrolled", t);
  });
}
window.addEventListener("scroll", h, { passive: true });
h();

requestAnimationFrame(() =>
  requestAnimationFrame(() => E?.setAttribute("data-nav-ready", ""))
);

function clearCloseHoverTimer() {
  if (closeHoverTimer) {
    clearTimeout(closeHoverTimer);
    closeHoverTimer = null;
  }
}

function P() {
  if (g) {
    clearTimeout(g);
    g = null;
  }
}

function D(t) {
  clearCloseHoverTimer();
  T = false;
  P();
  if (v === t) return;
  const e = document.getElementById(`mega-${t}`);
  const a = document.querySelector(`[data-dropdown="${t}"]`);
  if (!e || !a || !C) return;

  e.setAttribute("data-mega-measuring", "");
  const o = Array.from(document.querySelectorAll("[data-dropdown]"));
  const i = o.findIndex((n) => n.dataset.dropdown === t);
  let u = 0;
  if (v) {
    const n = o.findIndex((H) => H.dataset.dropdown === v);
    if (n !== -1 && i !== -1) u = i > n ? 1 : -1;
  }
  const l = 1.25;
  const m = u * l;
  const d = -u * l;
  document
    .querySelectorAll(".nav-mega-panel[data-mega-active]")
    .forEach((n) => {
      n.style.setProperty("--mega-shift-x", `${d}rem`);
    });

  e.style.transition = "none";
  e.style.setProperty("--mega-shift-x", `${m}rem`);
  void e.offsetHeight;
  e.style.transition = "";

  v = t;
  const targetHeight = e.offsetHeight;
  C.style.height = `${targetHeight}px`;

  requestAnimationFrame(() => {
    if (v !== t) {
      e.removeAttribute("data-mega-measuring");
      return;
    }
    document.querySelectorAll(".nav-mega-panel").forEach((n) => {
      if (n !== e) {
        n.removeAttribute("data-mega-active");
        n.removeAttribute("data-mega-measuring");
      }
    });
    e.setAttribute("data-mega-active", "");
    e.removeAttribute("data-mega-measuring");
  });

  document.querySelectorAll(".nav-link[aria-expanded]").forEach((n) => {
    n.setAttribute("aria-expanded", "false");
  });
  a.setAttribute("aria-expanded", "true");
  x?.classList.add("is-scrolled");
  M?.classList.remove("opacity-0");
  M?.classList.add("opacity-100");
}

function y() {
  clearCloseHoverTimer();
  if (C) C.style.height = "0px";
  document.querySelectorAll(".nav-mega-panel").forEach((t) => {
    t.removeAttribute("data-mega-active");
    t.removeAttribute("data-mega-measuring");
  });
  document.querySelectorAll(".nav-link[aria-expanded]").forEach((t) => {
    t.setAttribute("aria-expanded", "false");
  });
  v = null;
  M?.classList.add("opacity-0");
  M?.classList.remove("opacity-100");
  if (!(!x || isSolid() || window.scrollY > 10)) {
    T = true;
    P();
    g = setTimeout(() => {
      g = null;
      T = false;
      if (!v) h();
    }, SCROLL_RESTORE_MS);
  }
}

function scheduleClose() {
  clearCloseHoverTimer();
  closeHoverTimer = setTimeout(() => {
    closeHoverTimer = null;
    if (v) y();
  }, CLOSE_GRACE_MS);
}

document.querySelectorAll(".nav-item").forEach((t) => {
  const e = t.querySelector(".nav-link[data-dropdown]");
  if (e) {
    const a = e.dataset.dropdown;
    t.addEventListener("mouseenter", () => D(a));
    e.addEventListener("click", (ev) => {
      ev.preventDefault();
      if (v === a) y();
      else D(a);
    });
  } else {
    t.addEventListener("mouseenter", () => scheduleClose());
  }
});

const V = document.querySelector(".nav-desktop-wrap .nav-contain");
V?.addEventListener("mouseenter", () => clearCloseHoverTimer());
V?.addEventListener("mouseleave", () => scheduleClose());
C?.addEventListener("mouseenter", () => clearCloseHoverTimer());
C?.addEventListener("click", (t) => {
  if (t.target.closest("a")) y();
});

document.addEventListener("click", (t) => {
  if (v && !t.target.closest(".nav-contain")) y();
});
document.addEventListener("keydown", (t) => {
  if (t.key === "Escape" && v) y();
});

// Mobile Navigation (unchanged)
const f = document.querySelector(".mobile-nav-toggle");
const r = document.querySelector(".mobile-nav-overlay");
const A = r?.querySelector(".mobile-nav-bg");
const c = r?.querySelector(".mobile-nav-content");
const B = r ? Array.from(r.querySelectorAll(".mobile-nav-stagger")) : [];
const X = 220;
const Y = 500;
const Q = 460;
let b = null;
let L = null;
let p = null;
const U = window.matchMedia("(prefers-reduced-motion: reduce)");

function F() {
  if (b) {
    clearTimeout(b);
    b = null;
  }
  if (L) {
    clearTimeout(L);
    L = null;
  }
}
function _() {
  if (p != null) {
    cancelAnimationFrame(p);
    p = null;
  }
}
function O(t) {
  if (!c) return null;
  const e = c.getBoundingClientRect();
  const o = t.getBoundingClientRect().top - e.top + c.scrollTop;
  const i = Math.max(0, c.scrollHeight - c.clientHeight);
  return Math.min(i, Math.max(0, o));
}
function W(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function j(t) {
  _();
  if (!c) return;
  const e = O(t);
  if (e == null) return;
  if (U.matches) {
    c.scrollTop = e;
    return;
  }
  const a = c.scrollTop;
  const o = performance.now();
  const i = (u) => {
    if (!c) {
      p = null;
      return;
    }
    const l = Math.min((u - o) / Q, 1);
    const m = O(t);
    if (m == null) {
      p = null;
      return;
    }
    c.scrollTop = a + (m - a) * W(l);
    if (l < 1) {
      p = requestAnimationFrame(i);
      return;
    }
    c.scrollTop = m;
    p = null;
  };
  p = requestAnimationFrame(i);
}
function z() {
  if (!r) return;
  _();
  r.querySelectorAll(".mobile-nav-item").forEach((t) => t.classList.remove("is-open"));
  r.querySelectorAll("[data-mobile-accordion]").forEach((t) =>
    t.setAttribute("aria-expanded", "false")
  );
  r.querySelectorAll("[data-mobile-panel]").forEach((t) => t.classList.remove("is-open"));
}
function J() {
  if (!f || !r || !A) return;
  y();
  F();
  r.classList.remove("is-closing");
  k = true;
  if (!isSolid()) h();
  r.dataset.mobileNavVariant = "light";
  E?.setAttribute("data-mobile-nav-variant", "light");
  r.classList.remove("hidden");
  f.setAttribute("aria-expanded", "true");
  r.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    A.classList.add("is-open");
    requestAnimationFrame(() => {
      B.forEach((t) => t.classList.add("is-revealed"));
    });
  });
}
function R({ immediate: t = false } = {}) {
  if (!f || !r || !A) return;
  F();
  z();
  r.classList.add("is-closing");
  B.forEach((e) => e.classList.remove("is-revealed"));
  f.setAttribute("aria-expanded", "false");
  r.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (t) {
    A.classList.remove("is-open");
    r.classList.add("hidden");
    r.classList.remove("is-closing");
    delete r.dataset.mobileNavVariant;
    E?.removeAttribute("data-mobile-nav-variant");
    k = false;
    if (!isSolid()) h();
    return;
  }
  b = setTimeout(() => {
    b = null;
    A.classList.remove("is-open");
    L = setTimeout(() => {
      L = null;
      r.classList.add("hidden");
      r.classList.remove("is-closing");
      delete r.dataset.mobileNavVariant;
      E?.removeAttribute("data-mobile-nav-variant");
      k = false;
      if (!isSolid()) h();
    }, Y);
  }, X);
}
if (f && r) {
  f.addEventListener("click", () => {
    f.getAttribute("aria-expanded") === "true" ? R() : J();
  });
  r.addEventListener("click", (a) => {
    const o = a.target.closest("[data-mobile-accordion]");
    if (!o) return;
    const i = o.dataset.mobileAccordion;
    const u = r.querySelector(`[data-mobile-panel="${i}"]`);
    const l = o.closest(".mobile-nav-item");
    const m = o.getAttribute("aria-expanded") === "true";
    r.querySelectorAll(".mobile-nav-item").forEach((d) => d.classList.remove("is-open"));
    r.querySelectorAll("[data-mobile-accordion]").forEach((d) =>
      d.setAttribute("aria-expanded", "false")
    );
    r.querySelectorAll("[data-mobile-panel]").forEach((d) => d.classList.remove("is-open"));
    if (!m && l) {
      l.classList.add("is-open");
      o.setAttribute("aria-expanded", "true");
      u?.classList.add("is-open");
      j(l);
    }
  });
  document.addEventListener("keydown", (a) => {
    if (a.key === "Escape" && f.getAttribute("aria-expanded") === "true") R();
  });
  const t = window.matchMedia("(min-width: 65em)");
  const e = () => {
    if (t.matches) {
      if (f.getAttribute("aria-expanded") === "true") R({ immediate: true });
    } else {
      y();
    }
  };
  t.addEventListener("change", e);
  e();
}
