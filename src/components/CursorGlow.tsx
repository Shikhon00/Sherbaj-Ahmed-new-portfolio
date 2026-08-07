"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion) return;
    setEnabled(true);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let outerX = x;
    let outerY = y;
    let innerX = x;
    let innerY = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const tick = () => {
      outerX += (x - outerX) * 0.11;
      outerY += (y - outerY) * 0.11;
      innerX += (x - innerX) * 0.28;
      innerY += (y - innerY) * 0.28;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${innerX}px, ${innerY}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,245,0.16) 0%, rgba(139,45,255,0.08) 40%, transparent 70%)",
        }}
      />
      <div
        ref={innerRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(0,217,245,0.85) 0%, rgba(0,217,245,0.35) 45%, transparent 75%)",
        }}
      />
    </>
  );
}
