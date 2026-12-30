"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// the scroll stuff, all in one place. nothing here runs if the visitor asked for reduced motion.
// 1. photos and blocks fade up as they come in
// 2. the home reel drifts slower than the page (parallax)
// 3. the home stats count up once
// 4. the big name eases in
// 5. the huck sesh frame zooms out as it crosses the screen
// it also sizes the big "Aiden Urbine" lines to fill their row exactly.

const RISE = ".grid-fig, .bnums div, .bindex li, .bfilm, .babout img";

function fit(el: HTMLElement, pad = 0.99) {
  const box = el.parentElement;
  if (!box) return;
  const cs = getComputedStyle(box);
  const w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  if (!w) return;
  el.style.fontSize = "100px";
  const sw = el.scrollWidth;
  if (sw) el.style.fontSize = `${Math.floor(((100 * w) / sw) * pad)}px`;
}

export default function Effects() {
  const path = usePathname();

  // big type that fills the width (home name + footer)
  useEffect(() => {
    const run = () => document.querySelectorAll<HTMLElement>(".fit, .fit-mark").forEach((el) => fit(el, el.classList.contains("fit-mark") ? 0.98 : 0.99));
    run();
    document.fonts?.ready.then(run);
    window.addEventListener("resize", run);
    return () => window.removeEventListener("resize", run);
  }, [path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const cleanups: (() => void)[] = [];

    // 1. fade up
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    const arm = () =>
      document.querySelectorAll(RISE).forEach((el) => {
        if (el.classList.contains("rise")) return;
        el.classList.add("rise");
        io.observe(el);
      });
    arm();
    // the photo grid re-lays itself out on phones, pick up new cells
    const mo = new MutationObserver(arm);
    const main = document.getElementById("top");
    if (main) mo.observe(main, { childList: true, subtree: true });
    cleanups.push(() => { io.disconnect(); mo.disconnect(); });

    // 3. count up
    const nums = [...document.querySelectorAll<HTMLElement>(".bnums b")];
    const cio = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const b = e.target as HTMLElement;
        const final = b.dataset.v ?? b.textContent ?? "";
        const m = final.match(/^([+]?)([0-9.]+)([KM%]?)$/);
        if (!m) return;
        const end = parseFloat(m[2]);
        const dec = (m[2].split(".")[1] || "").length;
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          const k = 1 - Math.pow(1 - p, 3);
          b.textContent = p < 1 ? m[1] + (end * k).toFixed(dec) + m[3] : final;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 }
    );
    nums.forEach((b) => {
      b.dataset.v = b.textContent ?? "";
      cio.observe(b);
    });
    cleanups.push(() => {
      cio.disconnect();
      nums.forEach((b) => { if (b.dataset.v) b.textContent = b.dataset.v; });
    });

    // 4. name eases in
    const name = document.querySelector<HTMLElement>(".bname .fit");
    if (name) {
      name.classList.add("ease");
      requestAnimationFrame(() => requestAnimationFrame(() => name.classList.add("in")));
    }

    // 2 + 5. parallax and zoom
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const hv = document.querySelector<HTMLElement>(".hero video");
        if (hv) {
          const y = Math.min(window.scrollY, window.innerHeight);
          hv.style.transform = `translateY(${(y * 0.45).toFixed(1)}px) scale(1.12)`;
        }
        const hf = document.querySelector<HTMLElement>(".bfilm img");
        if (hf && hf.parentElement) {
          const r = hf.parentElement.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
          hf.style.transform = `scale(${(1.1 - 0.1 * p).toFixed(4)})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    return () => cleanups.forEach((c) => c());
  }, [path]);

  return null;
}
