"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

function isMobile() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 640; // Tailwind's 'sm' breakpoint
}

export default function ScrollEffects(): null {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const shouldUseLenis = !coarsePointer && window.innerWidth >= 1024;

    let lenis: Lenis | null = null;
    let rafId = 0;
    let scrollUpdateHandler: (() => void) | null = null;

    if (shouldUseLenis) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });
      scrollUpdateHandler = () => ScrollTrigger.update();
      lenis.on("scroll", scrollUpdateHandler);

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    }

    // REVEAL: general fade+slide for elements with data-animate="reveal"
    gsap.utils.toArray<HTMLElement>("[data-animate='reveal']").forEach((el) => {
      gsap.fromTo(
        el,
        isMobile()
          ? { y: 16, opacity: 0, willChange: "transform,opacity" }
          : { y: 28, opacity: 0, willChange: "transform,opacity" },
        {
          y: 0,
          opacity: 1,
          duration: isMobile() ? 0.5 : 0.72,
          ease: "power3.out",
          overwrite: true,
          scrollTrigger: {
            trigger: el,
            start: isMobile() ? "top 92%" : "top 85%",
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    // STAGGER: grid/card containers with data-animate="stagger" and .card children
    gsap.utils.toArray<HTMLElement>("[data-animate='stagger']").forEach((container) => {
      const cards = container.querySelectorAll<HTMLElement>(".card");
      if (!cards.length) return;
      gsap.from(cards, {
        y: isMobile() ? 12 : 24,
        opacity: 0,
        stagger: isMobile() ? 0.06 : 0.1,
        duration: isMobile() ? 0.45 : 0.62,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: isMobile() ? "top 90%" : "top 80%",
          once: true,
          fastScrollEnd: true,
        },
      });
    });

    // PARALLAX: skip heavy nodes (e.g. iframe/video wrappers) and avoid tween creation in onUpdate.
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      if (isMobile()) return;
      if (el.querySelector("iframe, video")) return;

      const setY = gsap.quickSetter(el, "y", "px");
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const move = (self.progress - 0.5) * -18;
          setY(move);
        },
      });
    });

    ScrollTrigger.refresh();

    // CLEANUP - clear timeout and handle async cleanup
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) {
        if (scrollUpdateHandler) lenis.off("scroll", scrollUpdateHandler);
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
