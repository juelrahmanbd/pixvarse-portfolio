"use client";

import { useEffect, type RefObject } from "react";

const CLOSE_GRACE_MS = 180;
const SCROLL_RESTORE_MS = 480;
const MOBILE_OPEN_DELAY_MS = 220;
const MOBILE_CLOSE_DURATION_MS = 500;
const MOBILE_SCROLL_MS = 460;

export function useNavbarController(
  navRef: RefObject<HTMLDivElement | null>,
  pathname: string,
  showChrome: boolean,
  isSolid: boolean
) {
  // Attach all navbar, mega-menu, radius-hover, and mobile-nav listeners
  // synchronously on mount with full AbortController cleanup.
  useEffect(() => {
    if (!showChrome) return;
    const container = navRef.current;
    if (!container) return;

    const navRoot = container.querySelector<HTMLElement>("#nav-component");
    if (!navRoot) return;

    const controller = new AbortController();
    const { signal } = controller;

    navRoot.setAttribute("data-nav-solid", isSolid ? "true" : "false");

    const navContains = Array.from(
      navRoot.querySelectorAll<HTMLElement>(".nav-contain")
    );
    const desktopContain = navRoot.querySelector<HTMLElement>(
      ".nav-desktop-wrap .nav-contain"
    );
    const separator = navRoot.querySelector<HTMLElement>(".nav-separator");
    const megaStack = navRoot.querySelector<HTMLElement>(".nav-mega-stack");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let activeDropdown: string | null = null;
    let isRestoringScroll = false;
    let scrollRestoreTimer: number | null = null;
    let closeHoverTimer: number | null = null;
    let mobileNavActive = false;

    const clearCloseHoverTimer = () => {
      if (closeHoverTimer !== null) {
        window.clearTimeout(closeHoverTimer);
        closeHoverTimer = null;
      }
    };

    const clearScrollRestoreTimer = () => {
      if (scrollRestoreTimer !== null) {
        window.clearTimeout(scrollRestoreTimer);
        scrollRestoreTimer = null;
      }
    };

    const syncScrollState = () => {
      if (navRoot.getAttribute("data-nav-solid") === "true") {
        navContains.forEach((el) => el.classList.remove("is-scrolled"));
        return;
      }
      const scrolled = window.scrollY > 10;
      navContains.forEach((el) => {
        if (el === desktopContain && (activeDropdown || isRestoringScroll) && !scrolled) {
          el.classList.add("is-scrolled");
          return;
        }
        if (el !== desktopContain && mobileNavActive && !scrolled) {
          el.classList.add("is-scrolled");
          return;
        }
        el.classList.toggle("is-scrolled", scrolled);
      });
    };

    window.addEventListener("scroll", syncScrollState, { passive: true, signal });
    syncScrollState();

    // Mark nav ready after first paint so initial state doesn't flash transitions
    let readyRaf1 = 0;
    let readyRaf2 = 0;
    readyRaf1 = window.requestAnimationFrame(() => {
      readyRaf2 = window.requestAnimationFrame(() => {
        navRoot.setAttribute("data-nav-ready", "");
      });
    });

    // Radius hover list micro-interaction
    const hoverCleanupTimers: number[] = [];
    if (finePointer.matches) {
      navRoot
        .querySelectorAll<HTMLElement>("[data-radius-hover-list]")
        .forEach((listEl) => {
          const items = Array.from(
            listEl.querySelectorAll<HTMLElement>("[data-radius-hover-item]")
          );
          if (!items.length) return;

          let rafId = 0;
          let leaveTimer = 0;

          const clearTargetClasses = () => {
            items.forEach((item) => item.classList.remove("is-hover-target"));
          };

          const updateMetrics = (item: HTMLElement) => {
            const listRect = listEl.getBoundingClientRect();
            const itemRect = item.getBoundingClientRect();
            listEl.style.setProperty("--radius-hover-x", `${itemRect.left - listRect.left}px`);
            listEl.style.setProperty("--radius-hover-y", `${itemRect.top - listRect.top}px`);
            listEl.style.setProperty("--radius-hover-w", `${itemRect.width}px`);
            listEl.style.setProperty("--radius-hover-h", `${itemRect.height}px`);
          };

          const resetHover = () => {
            if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
            if (leaveTimer) {
              window.clearTimeout(leaveTimer);
              leaveTimer = 0;
            }
            delete listEl.dataset.radiusHoverSeen;
            listEl.style.setProperty("--radius-hover-duration", "100ms");
            listEl.style.setProperty("--radius-hover-opacity-duration", "85ms");
            listEl.classList.remove("is-hovering", "is-radius-hover", "is-hover-primed");
            clearTargetClasses();
          };

          const scheduleReset = () => {
            if (leaveTimer) window.clearTimeout(leaveTimer);
            leaveTimer = window.setTimeout(() => {
              leaveTimer = 0;
              if (!items.some((item) => item.matches(":hover"))) {
                resetHover();
              }
            }, 25);
            hoverCleanupTimers.push(leaveTimer);
          };

          listEl.addEventListener("pointerleave", resetHover, { signal });
          listEl.addEventListener("pointercancel", resetHover, { signal });

          items.forEach((item) => {
            item.addEventListener("pointerleave", scheduleReset, { signal });
            item.addEventListener(
              "pointerenter",
              () => {
                if (!finePointer.matches) return;
                if (leaveTimer) {
                  window.clearTimeout(leaveTimer);
                  leaveTimer = 0;
                }
                if (rafId) {
                  window.cancelAnimationFrame(rafId);
                  rafId = 0;
                }
                const firstHover = listEl.dataset.radiusHoverSeen !== "true";
                clearTargetClasses();

                if (firstHover) {
                  listEl.classList.add("is-hover-primed");
                  listEl.classList.remove("is-hovering", "is-radius-hover");
                  listEl.style.setProperty("--radius-hover-duration", "0ms");
                  listEl.style.setProperty("--radius-hover-opacity-duration", "0ms");
                  updateMetrics(item);
                  void listEl.offsetWidth;
                  rafId = window.requestAnimationFrame(() => {
                    rafId = 0;
                    if (item.matches(":hover")) {
                      listEl.style.setProperty("--radius-hover-duration", "330ms");
                      listEl.style.setProperty("--radius-hover-opacity-duration", "155ms");
                      listEl.classList.remove("is-hover-primed");
                      listEl.classList.add("is-hovering", "is-radius-hover");
                      item.classList.add("is-hover-target");
                      listEl.dataset.radiusHoverSeen = "true";
                    }
                  });
                  return;
                }

                listEl.style.setProperty("--radius-hover-duration", "230ms");
                listEl.style.setProperty("--radius-hover-opacity-duration", "125ms");
                updateMetrics(item);
                item.classList.add("is-hover-target");
                listEl.classList.remove("is-hover-primed", "is-radius-hover");
                listEl.classList.add("is-hovering");
                listEl.dataset.radiusHoverSeen = "true";
              },
              { signal }
            );
          });
        });
    }

    const openDropdown = (key: string) => {
      clearCloseHoverTimer();
      isRestoringScroll = false;
      clearScrollRestoreTimer();
      if (activeDropdown === key) return;

      const panel = navRoot.querySelector<HTMLElement>(`#mega-${key}`);
      const trigger = navRoot.querySelector<HTMLElement>(`[data-dropdown="${key}"]`);
      if (!panel || !trigger || !megaStack) return;

      panel.setAttribute("data-mega-measuring", "");
      const triggers = Array.from(
        navRoot.querySelectorAll<HTMLElement>("[data-dropdown]")
      );
      const nextIdx = triggers.findIndex((el) => el.dataset.dropdown === key);
      let direction = 0;
      if (activeDropdown) {
        const prevIdx = triggers.findIndex(
          (el) => el.dataset.dropdown === activeDropdown
        );
        if (prevIdx !== -1 && nextIdx !== -1) {
          direction = nextIdx > prevIdx ? 1 : -1;
        }
      }

      const shiftRem = 1.25;
      navRoot
        .querySelectorAll<HTMLElement>(".nav-mega-panel[data-mega-active]")
        .forEach((activeEl) => {
          activeEl.style.setProperty("--mega-shift-x", `${-direction * shiftRem}rem`);
        });

      panel.style.transition = "none";
      panel.style.setProperty("--mega-shift-x", `${direction * shiftRem}rem`);
      void panel.offsetHeight;
      panel.style.transition = "";

      activeDropdown = key;
      const targetHeight = panel.offsetHeight;
      megaStack.style.height = `${targetHeight}px`;

      window.requestAnimationFrame(() => {
        if (activeDropdown !== key) {
          panel.removeAttribute("data-mega-measuring");
          return;
        }
        navRoot
          .querySelectorAll<HTMLElement>(".nav-mega-panel")
          .forEach((p) => {
            if (p !== panel) {
              p.removeAttribute("data-mega-active");
              p.removeAttribute("data-mega-measuring");
            }
          });
        panel.setAttribute("data-mega-active", "");
        panel.removeAttribute("data-mega-measuring");
      });

      navRoot
        .querySelectorAll<HTMLElement>(".nav-link[aria-expanded]")
        .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      trigger.setAttribute("aria-expanded", "true");

      if (navRoot.getAttribute("data-nav-solid") !== "true") {
        desktopContain?.classList.add("is-scrolled");
      }
      separator?.classList.remove("opacity-0");
      separator?.classList.add("opacity-100");
    };

    const closeDropdown = () => {
      clearCloseHoverTimer();
      if (megaStack) megaStack.style.height = "0px";
      navRoot.querySelectorAll<HTMLElement>(".nav-mega-panel").forEach((panel) => {
        panel.removeAttribute("data-mega-active");
        panel.removeAttribute("data-mega-measuring");
      });
      navRoot
        .querySelectorAll<HTMLElement>(".nav-link[aria-expanded]")
        .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      activeDropdown = null;
      separator?.classList.add("opacity-0");
      separator?.classList.remove("opacity-100");

      if (
        desktopContain &&
        navRoot.getAttribute("data-nav-solid") !== "true" &&
        window.scrollY <= 10
      ) {
        isRestoringScroll = true;
        clearScrollRestoreTimer();
        scrollRestoreTimer = window.setTimeout(() => {
          scrollRestoreTimer = null;
          isRestoringScroll = false;
          if (!activeDropdown) syncScrollState();
        }, SCROLL_RESTORE_MS);
      }
    };

    const scheduleClose = () => {
      clearCloseHoverTimer();
      closeHoverTimer = window.setTimeout(() => {
        closeHoverTimer = null;
        if (activeDropdown) closeDropdown();
      }, CLOSE_GRACE_MS);
    };

    // Bind desktop nav items (hover + click)
    navRoot.querySelectorAll<HTMLElement>(".nav-item").forEach((item) => {
      const trigger = item.querySelector<HTMLElement>(".nav-link[data-dropdown]");
      if (trigger) {
        const key = trigger.dataset.dropdown;
        if (!key) return;

        item.addEventListener("pointerenter", () => openDropdown(key), { signal });
        item.addEventListener("mouseenter", () => openDropdown(key), { signal });
        trigger.addEventListener(
          "click",
          (ev) => {
            ev.preventDefault();
            if (activeDropdown === key) closeDropdown();
            else openDropdown(key);
          },
          { signal }
        );
      } else {
        item.addEventListener("pointerenter", scheduleClose, { signal });
        item.addEventListener("mouseenter", scheduleClose, { signal });
      }
    });

    desktopContain?.addEventListener("pointerenter", clearCloseHoverTimer, { signal });
    desktopContain?.addEventListener("mouseenter", clearCloseHoverTimer, { signal });
    desktopContain?.addEventListener("pointerleave", scheduleClose, { signal });
    desktopContain?.addEventListener("mouseleave", scheduleClose, { signal });
    desktopContain?.addEventListener(
      "focusout",
      (ev) => {
        const related = ev.relatedTarget as Node | null;
        if (activeDropdown && (!related || !desktopContain.contains(related))) {
          closeDropdown();
        }
      },
      { signal }
    );

    megaStack?.addEventListener("pointerenter", clearCloseHoverTimer, { signal });
    megaStack?.addEventListener("mouseenter", clearCloseHoverTimer, { signal });
    megaStack?.addEventListener(
      "click",
      (ev) => {
        const target = ev.target as HTMLElement | null;
        if (target?.closest("a")) closeDropdown();
      },
      { signal }
    );

    document.addEventListener(
      "click",
      (ev) => {
        const target = ev.target as HTMLElement | null;
        if (activeDropdown && !target?.closest(".nav-contain")) {
          closeDropdown();
        }
      },
      { signal }
    );

    document.addEventListener(
      "keydown",
      (ev) => {
        if (ev.key === "Escape" && activeDropdown) {
          const currentTrigger = navRoot.querySelector<HTMLElement>(
            `[data-dropdown="${activeDropdown}"]`
          );
          closeDropdown();
          currentTrigger?.focus();
        }
      },
      { signal }
    );

    // Mobile Navigation
    const mobileToggle = navRoot.querySelector<HTMLElement>(".mobile-nav-toggle");
    const mobileOverlay = container.querySelector<HTMLElement>(".mobile-nav-overlay");
    const mobileBg = mobileOverlay?.querySelector<HTMLElement>(".mobile-nav-bg");
    const mobileContent =
      mobileOverlay?.querySelector<HTMLElement>(".mobile-nav-content");
    const mobileStaggers = mobileOverlay
      ? Array.from(mobileOverlay.querySelectorAll<HTMLElement>(".mobile-nav-stagger"))
      : [];

    let mobileOpenTimer: number | null = null;
    let mobileCloseTimer: number | null = null;
    let mobileScrollRaf: number | null = null;

    const clearMobileTimers = () => {
      if (mobileOpenTimer !== null) {
        window.clearTimeout(mobileOpenTimer);
        mobileOpenTimer = null;
      }
      if (mobileCloseTimer !== null) {
        window.clearTimeout(mobileCloseTimer);
        mobileCloseTimer = null;
      }
    };

    const cancelMobileScroll = () => {
      if (mobileScrollRaf !== null) {
        window.cancelAnimationFrame(mobileScrollRaf);
        mobileScrollRaf = null;
      }
    };

    const getScrollTargetTop = (el: HTMLElement) => {
      if (!mobileContent) return null;
      const contentRect = mobileContent.getBoundingClientRect();
      const raw = el.getBoundingClientRect().top - contentRect.top + mobileContent.scrollTop;
      const max = Math.max(0, mobileContent.scrollHeight - mobileContent.clientHeight);
      return Math.min(max, Math.max(0, raw));
    };

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const scrollMobileItemIntoView = (el: HTMLElement) => {
      cancelMobileScroll();
      if (!mobileContent) return;
      const target = getScrollTargetTop(el);
      if (target == null) return;
      if (reducedMotion.matches) {
        mobileContent.scrollTop = target;
        return;
      }
      const startTop = mobileContent.scrollTop;
      const startTime = performance.now();
      const step = (now: number) => {
        if (!mobileContent) {
          mobileScrollRaf = null;
          return;
        }
        const progress = Math.min((now - startTime) / MOBILE_SCROLL_MS, 1);
        const currentTarget = getScrollTargetTop(el);
        if (currentTarget == null) {
          mobileScrollRaf = null;
          return;
        }
        mobileContent.scrollTop =
          startTop + (currentTarget - startTop) * easeInOutCubic(progress);
        if (progress < 1) {
          mobileScrollRaf = window.requestAnimationFrame(step);
          return;
        }
        mobileContent.scrollTop = currentTarget;
        mobileScrollRaf = null;
      };
      mobileScrollRaf = window.requestAnimationFrame(step);
    };

    const resetMobileAccordions = () => {
      if (!mobileOverlay) return;
      cancelMobileScroll();
      mobileOverlay
        .querySelectorAll(".mobile-nav-item")
        .forEach((item) => item.classList.remove("is-open"));
      mobileOverlay
        .querySelectorAll("[data-mobile-accordion]")
        .forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      mobileOverlay
        .querySelectorAll("[data-mobile-panel]")
        .forEach((panel) => panel.classList.remove("is-open"));
    };

    const openMobileNav = () => {
      if (!mobileToggle || !mobileOverlay || !mobileBg) return;
      closeDropdown();
      clearMobileTimers();
      mobileOverlay.classList.remove("is-closing");
      mobileNavActive = true;
      syncScrollState();
      mobileOverlay.dataset.mobileNavVariant = "light";
      navRoot.setAttribute("data-mobile-nav-variant", "light");
      mobileOverlay.classList.remove("hidden");
      mobileToggle.setAttribute("aria-expanded", "true");
      mobileOverlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      window.requestAnimationFrame(() => {
        mobileBg.classList.add("is-open");
        window.requestAnimationFrame(() => {
          mobileStaggers.forEach((el) => el.classList.add("is-revealed"));
        });
      });
    };

    const closeMobileNav = (immediate = false) => {
      if (!mobileToggle || !mobileOverlay || !mobileBg) return;
      clearMobileTimers();
      resetMobileAccordions();
      mobileOverlay.classList.add("is-closing");
      mobileStaggers.forEach((el) => el.classList.remove("is-revealed"));
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      if (immediate) {
        mobileBg.classList.remove("is-open");
        mobileOverlay.classList.add("hidden");
        mobileOverlay.classList.remove("is-closing");
        delete mobileOverlay.dataset.mobileNavVariant;
        navRoot.removeAttribute("data-mobile-nav-variant");
        mobileNavActive = false;
        syncScrollState();
        return;
      }

      mobileOpenTimer = window.setTimeout(() => {
        mobileOpenTimer = null;
        mobileBg.classList.remove("is-open");
        mobileCloseTimer = window.setTimeout(() => {
          mobileCloseTimer = null;
          mobileOverlay.classList.add("hidden");
          mobileOverlay.classList.remove("is-closing");
          delete mobileOverlay.dataset.mobileNavVariant;
          navRoot.removeAttribute("data-mobile-nav-variant");
          mobileNavActive = false;
          syncScrollState();
        }, MOBILE_CLOSE_DURATION_MS);
      }, MOBILE_OPEN_DELAY_MS);
    };

    if (mobileToggle && mobileOverlay) {
      mobileToggle.addEventListener(
        "click",
        () => {
          if (mobileToggle.getAttribute("aria-expanded") === "true") {
            closeMobileNav();
          } else {
            openMobileNav();
          }
        },
        { signal }
      );

      mobileOverlay.addEventListener(
        "click",
        (ev) => {
          const target = ev.target as HTMLElement | null;
          if (!target) return;

          if (target.closest("a")) {
            closeMobileNav(true);
            return;
          }

          const accordionBtn = target.closest<HTMLElement>("[data-mobile-accordion]");
          if (!accordionBtn) return;

          const key = accordionBtn.dataset.mobileAccordion;
          const panel = mobileOverlay.querySelector<HTMLElement>(
            `[data-mobile-panel="${key}"]`
          );
          const item = accordionBtn.closest<HTMLElement>(".mobile-nav-item");
          const wasOpen = accordionBtn.getAttribute("aria-expanded") === "true";

          mobileOverlay
            .querySelectorAll(".mobile-nav-item")
            .forEach((el) => el.classList.remove("is-open"));
          mobileOverlay
            .querySelectorAll("[data-mobile-accordion]")
            .forEach((el) => el.setAttribute("aria-expanded", "false"));
          mobileOverlay
            .querySelectorAll("[data-mobile-panel]")
            .forEach((el) => el.classList.remove("is-open"));

          if (!wasOpen && item) {
            item.classList.add("is-open");
            accordionBtn.setAttribute("aria-expanded", "true");
            panel?.classList.add("is-open");
            scrollMobileItemIntoView(item);
          }
        },
        { signal }
      );

      document.addEventListener(
        "keydown",
        (ev) => {
          if (
            ev.key === "Escape" &&
            mobileToggle.getAttribute("aria-expanded") === "true"
          ) {
            closeMobileNav();
            mobileToggle.focus();
          }
        },
        { signal }
      );

      const desktopMq = window.matchMedia("(min-width: 65em)");
      const handleViewportChange = () => {
        if (desktopMq.matches) {
          if (mobileToggle.getAttribute("aria-expanded") === "true") {
            closeMobileNav(true);
          }
        } else {
          closeDropdown();
        }
      };
      desktopMq.addEventListener("change", handleViewportChange, { signal });
      handleViewportChange();
    }

    return () => {
      controller.abort();
      window.cancelAnimationFrame(readyRaf1);
      window.cancelAnimationFrame(readyRaf2);
      clearCloseHoverTimer();
      clearScrollRestoreTimer();
      clearMobileTimers();
      cancelMobileScroll();
      hoverCleanupTimers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = "";
    };
  }, [navRef, showChrome, isSolid]);

  // Reset open menus & sync solid state on SPA route transitions
  useEffect(() => {
    if (!showChrome) return;
    const container = navRef.current;
    if (!container) return;

    const navRoot = container.querySelector<HTMLElement>("#nav-component");
    if (!navRoot) return;

    navRoot.setAttribute("data-nav-solid", isSolid ? "true" : "false");

    const megaStack = navRoot.querySelector<HTMLElement>(".nav-mega-stack");
    if (megaStack) megaStack.style.height = "0px";
    navRoot.querySelectorAll<HTMLElement>(".nav-mega-panel").forEach((panel) => {
      panel.removeAttribute("data-mega-active");
      panel.removeAttribute("data-mega-measuring");
    });
    navRoot
      .querySelectorAll<HTMLElement>('[aria-expanded="true"]')
      .forEach((btn) => btn.setAttribute("aria-expanded", "false"));

    const separator = navRoot.querySelector<HTMLElement>(".nav-separator");
    separator?.classList.add("opacity-0");
    separator?.classList.remove("opacity-100");

    const mobileOverlay = container.querySelector<HTMLElement>(".mobile-nav-overlay");
    if (mobileOverlay) {
      mobileOverlay.classList.add("hidden");
      mobileOverlay.classList.remove("is-open", "is-closing");
      mobileOverlay.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
  }, [navRef, pathname, showChrome, isSolid]);
}
