"use client";

import Lenis from "lenis";
import type { ReactNode } from "react";
import { useEffect } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps): React.ReactElement {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: {
        offset: -88
      },
      lerp: 0.08,
      smoothWheel: true,
      stopInertiaOnNavigate: true,
      wheelMultiplier: 0.9,
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
