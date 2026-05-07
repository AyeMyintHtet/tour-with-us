"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface MotionProps {
  children: ReactNode;
  className?: string;
}

interface AnimatedSectionProps extends MotionProps {
  id?: string;
}

interface AnimatedItemProps extends MotionProps {
  delay?: number;
}

const sectionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 42
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const groupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08
    }
  }
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut"
    }
  }
};

export function AnimatedSection({ id, children, className }: AnimatedSectionProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      {children}
    </motion.section>
  );
}

export function AnimatedGroup({ children, className }: MotionProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={groupVariants}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({ children, className, delay = 0 }: AnimatedItemProps): React.ReactElement {
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      transition={{
        delay
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedImageFrame({ children, className }: MotionProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.012 }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedHeroBackdrop({ children }: MotionProps): React.ReactElement {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute inset-0"
      initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
