"use client";

import { LazyMotion, domAnimation, m, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

type MotionProviderProps = {
  children: ReactNode;
};

export function MotionProvider({ children }: MotionProviderProps) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}

type StaggerGridProps = {
  children: ReactNode;
  className?: string;
};

export function StaggerGrid({ children, className }: StaggerGridProps) {
  return (
    <m.div
      animate="visible"
      className={className}
      initial="hidden"
      variants={containerVariants}
    >
      {children}
    </m.div>
  );
}

export function FadeUp({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <m.div className={className} variants={itemVariants} {...props}>
      {children}
    </m.div>
  );
}

export function MotionArticle({
  children,
  className,
  ...props
}: HTMLMotionProps<"article">) {
  return (
    <m.article
      className={className}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      variants={itemVariants}
      whileHover={{ scale: 1.015, y: -4 }}
      {...props}
    >
      {children}
    </m.article>
  );
}
