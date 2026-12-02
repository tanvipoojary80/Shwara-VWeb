import { useEffect, useRef, useState } from "react";

/**
 * Editorial Champagne Gold desktop-only cursor ring.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return finePointer && !reducedMotion;
  });
  const [cursorState, setCursorState] = useState("default");

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    function onMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    }

    function onOver(e) {
      const interactive = e.target.closest(
        "a, button, input, select, textarea, [data-cursor='pointer']"
      );
      const dragZone = e.target.closest("[data-cursor='drag']");
      if (dragZone) {
        setCursorState("drag");
      } else if (interactive) {
        setCursorState("pointer");
      } else {
        setCursorState("default");
      }
    }

    function tick() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`svw-cursor-dot svw-cursor-dot--${cursorState}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`svw-cursor-ring svw-cursor-ring--${cursorState}`}
        aria-hidden="true"
      />
    </>
  );
}

export default CustomCursor;
