import { useEffect, useRef, useState } from "react";
import "./DrawnArrow.css";

/**
 * A hand-drawn arrow/doodle that animates its stroke on mount using
 * stroke-dasharray / stroke-dashoffset. `variant` selects which doodle path
 * to render so the same component can be reused across pages.
 */
const PATHS = {
  curve: "M4 40 C 30 4, 70 4, 96 30",
  loop: "M8 8 C 40 -6, 64 20, 40 34 C 20 46, 30 62, 56 56 C 70 52, 74 40, 66 32",
  swoop: "M6 6 C 40 40, 20 70, 60 74 C 80 76, 92 64, 88 50",
  underline: "M4 12 C 40 2, 90 2, 126 12",
};

const VIEWBOX = {
  curve: "0 0 100 46",
  loop: "0 0 90 78",
  swoop: "0 0 100 84",
  underline: "0 0 130 20",
};

export default function DrawnArrow({
  variant = "curve",
  className = "",
  delay = 0,
  withHead = true,
}) {
  const pathRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const length = el.getTotalLength();
    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;
    // Force reflow then trigger animation
    requestAnimationFrame(() => {
      setTimeout(() => setReady(true), delay);
    });
  }, [delay]);

  return (
    <svg
      className={`drawn-arrow ${className} ${ready ? "is-drawn" : ""}`}
      viewBox={VIEWBOX[variant]}
      fill="none"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={PATHS[variant]}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {withHead && (variant === "curve" || variant === "swoop") && (
        <path
          className="arrow-head"
          d={
            variant === "curve"
              ? "M86 22 L96 30 L88 38"
              : "M78 42 L88 50 L78 58"
          }
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
