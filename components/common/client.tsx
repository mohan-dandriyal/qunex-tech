"use client";

import { useEffect, useRef } from "react";

/** Adds `data-in` to every `[data-reveal]` element once it scrolls into view (WOW.js / waypoint replacement). */
export function MotionRoot() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    let frame = 0;
    const scan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.querySelectorAll("[data-reveal]:not([data-in])").forEach((element) => io.observe(element));
      });
    };
    const mutations = new MutationObserver(scan);
    // Touching server-rendered nodes before React finishes hydrating them causes
    // hydration mismatches, so wait for the page to load and go idle first.
    let idle = 0;
    const start = () => {
      const run = () => { scan(); mutations.observe(document.body, { childList: true, subtree: true }); };
      idle = typeof requestIdleCallback === "function" ? requestIdleCallback(run, { timeout: 600 }) : window.setTimeout(run, 150);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle); else window.clearTimeout(idle);
      cancelAnimationFrame(frame); io.disconnect(); mutations.disconnect();
    };
  }, []);
  return null;
}

/** A handful of slow drifting dots, like Codera's tsParticles backdrop. */
export function Particles({ count = 6 }: { count?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = element.getContext("2d");
    if (!context) return;
    const colors = ["#fa510f", "#8792a3"];
    let width = 0, height = 0, frame = 0, visible = false;
    const dots = Array.from({ length: count }, (_, index) => ({
      x: Math.random(), y: Math.random(), r: 2 + Math.random() * 7,
      vx: 0.25 + Math.random() * 0.45, vy: (Math.random() - 0.5) * 0.25, color: colors[index % 2],
    }));
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = element.clientWidth; height = element.clientHeight;
      element.width = width * ratio; element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const dot of dots) {
        dot.x += dot.vx / width; dot.y += dot.vy / height;
        if (dot.x * width > width + 10) dot.x = -10 / width;
        if (dot.y < 0 || dot.y > 1) dot.vy *= -1;
        context.globalAlpha = 0.25;
        context.fillStyle = dot.color;
        context.beginPath(); context.arc(dot.x * width, dot.y * height, dot.r, 0, Math.PI * 2); context.fill();
      }
      if (visible) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    resize(); io.observe(element);
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); io.disconnect(); removeEventListener("resize", resize); };
  }, [count]);
  return <canvas ref={canvas} className="qt-particles" aria-hidden="true" />;
}

