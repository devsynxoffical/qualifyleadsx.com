"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";

export type SmoothScrollHandle = Lenis;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const firstPath = useRef(true);
  const viaHistory = useRef(false);

  // Back and forward keep the position the visitor left; every other page change starts at the top.
  useEffect(() => {
    const onPop = () => {
      viaHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Lenis keeps its own scroll target, so after a client-side page change it pulled the
  // new page back to the old position (pages opened part way down). Reset it on each new page.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (viaHistory.current) {
      viaHistory.current = false;
      lenisRef.current?.resize();
      return;
    }
    if (window.location.hash) return;
    const toTop = () => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo(0, 0);
    };
    toTop();
    const raf = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      anchors: false,
      // Let any element that scrolls by itself (popups, menus, long captions) take the
      // mouse wheel and touch scroll. Without this, Lenis swallowed wheel events inside
      // the case study popup and the page looked stuck (reported 20 Nov 2026).
      allowNestedScroll: true,
      prevent: (node: HTMLElement) =>
        !!node.closest?.("[data-lenis-prevent], [role='dialog'], [aria-modal='true']"),
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const scrollToHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        scrollToId(window.location.hash);
      }
    };

    if (typeof window !== "undefined" && window.location.hash) {
      setTimeout(scrollToHash, 300);
      setTimeout(scrollToHash, 800);
    }

    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      gsap.ticker.remove(raf);
      lenis.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
  }, []);

  return <>{children}</>;
}

export function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { duration: 1.4, offset: -96 });
  } else {
    (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
