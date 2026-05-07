"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";

const panelTransition = {
  duration: 1.45,
  ease: [0.76, 0, 0.24, 1],
  delay: 0.28
} as const;

const leftPanelVariants: Variants = {
  closed: {
    x: "0%"
  },
  open: {
    x: "-100%",
    transition: panelTransition
  }
};

const rightPanelVariants: Variants = {
  closed: {
    x: "0%"
  },
  open: {
    x: "100%",
    transition: panelTransition
  }
};

const seamVariants: Variants = {
  closed: {
    scaleY: 1,
    opacity: 1
  },
  open: {
    scaleY: 0.82,
    opacity: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay: 0.54
    }
  }
};

export function PageCurtain(): React.ReactElement | null {
  const prefersReducedMotion = useReducedMotion();
  const [isCurtainVisible, setIsCurtainVisible] = useState(true);
  const shouldRenderCurtain = isCurtainVisible && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldRenderCurtain) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldRenderCurtain]);

  return (
    <AnimatePresence>
      {shouldRenderCurtain ? (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] overflow-hidden bg-[var(--forest)]"
          initial="closed"
          animate="open"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[var(--forest)]"
            variants={leftPanelVariants}
            onAnimationComplete={() => setIsCurtainVisible(false)}
          >
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(251,248,241,0.08),rgba(251,248,241,0)_42%,rgba(199,154,70,0.2))]" />
            <div className="absolute right-0 top-0 h-full w-px bg-[var(--gold)]/65" />
          </motion.div>

          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[var(--linen)]"
            variants={rightPanelVariants}
          >
            <div className="absolute inset-0 bg-[linear-gradient(240deg,rgba(29,42,36,0.08),rgba(29,42,36,0)_46%,rgba(176,102,79,0.2))]" />
            <div className="absolute left-0 top-0 h-full w-px bg-[var(--gold)]/65" />
          </motion.div>

          <motion.div
            className="absolute left-1/2 top-1/2 h-[72svh] w-px -translate-x-1/2 -translate-y-1/2 bg-[var(--gold)] shadow-[0_0_36px_rgba(199,154,70,0.55)]"
            variants={seamVariants}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--gold)]/65 bg-[rgba(251,248,241,0.08)] backdrop-blur"
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: [0.84, 1, 0.72], opacity: [0, 1, 0] }}
            transition={{ duration: 0.95, ease: "easeOut", delay: 0.18 }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
