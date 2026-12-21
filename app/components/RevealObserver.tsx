"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".rv:not(.in)");

    try {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 },
      );

      nodes.forEach((node) => observer.observe(node));

      return () => observer.disconnect();
    } catch {
      nodes.forEach((node) => node.classList.add("in"));
    }
  }, []);

  return null;
}
