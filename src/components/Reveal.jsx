"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
  as: Component = "div",
  children,
  className = "",
  delay = 100,
  replay = false,
  ...props
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    let rafId = null;
    let rafId2 = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          rafId = requestAnimationFrame(() => {
            rafId2 = requestAnimationFrame(() => {
              setIsVisible(true);
            });
          });

          if (!replay) {
            observer.unobserve(entry.target);
          }
        } else if (replay) {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          if (rafId2 !== null) {
            cancelAnimationFrame(rafId2);
            rafId2 = null;
          }
          setIsVisible(false);
        }
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      },
    );

    observer.observe(node);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (rafId2 !== null) {
        cancelAnimationFrame(rafId2);
      }
      observer.disconnect();
    };
  }, [replay]);

  return (
    <Component
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Component>
  );
}
