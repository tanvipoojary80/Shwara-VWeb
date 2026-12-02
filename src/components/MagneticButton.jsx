import { useRef, useState } from "react";

/**
 * Subtle magnetic interaction wrapper for desktop CTAs.
 * Respects reduced motion and touch devices automatically.
 */
function MagneticButton({
  as = "button",
  className = "",
  strength = 0.28,
  children,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const isReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const isTouch =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;

  function handleMouseMove(e) {
    if (isReducedMotion || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const Component = as;

  return (
    <Component
      ref={ref}
      className={`svw-magnetic ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}

export default MagneticButton;
