"use client";
import { motion, type Variants } from "framer-motion";
import type { ReactNode, CSSProperties } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, ease: EASE } },
};

const stagger = (gap = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Scroll-triggered reveal: fade up once when it enters the viewport. */
export function Reveal({ children, delay = 0, className, style, id }: { children: ReactNode; delay?: number; className?: string; style?: any; id?: string }) {
  return (
    <motion.div id={id} className={className} style={style} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: fadeUp.hidden, show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE, delay } } }}>
      {children}
    </motion.div>
  );
}

/** Container whose Item children stagger in on scroll. */
export function Stagger({ children, className, gap = 0.09 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={stagger(gap)}>
      {children}
    </motion.div>
  );
}

/** Hero container: staggers on page load instead of on scroll. */
export function HeroStagger({ children, className, delay = 0.1 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial="hidden" animate="show" variants={stagger(0.12, delay)}>{children}</motion.div>;
}

/** Child of Stagger / HeroStagger. Optional hover lift for cards. */
export function Item({ children, className, lift = false, as = "div" }: { children: ReactNode; className?: string; lift?: boolean; as?: "div" | "figure" | "span" }) {
  const M: any = (motion as any)[as];
  return (
    <M className={className} variants={fadeUp}
      whileHover={lift ? { y: -8, scale: 1.012, boxShadow: "0 22px 48px rgba(18,109,251,0.14)", transition: { type: "spring", stiffness: 260, damping: 22 } } : undefined}>
      {children}
    </M>
  );
}

/** Gentle infinite bob for the floating tiles. */
export function Bob({ className, rotate, children, dur = 5, dy = 10, delay = 0 }: { className: string; rotate: number; children: ReactNode; dur?: number; dy?: number; delay?: number }) {
  return (
    <motion.div className={className} style={{ rotate }} initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -dy, 0] }}
      transition={{ opacity: { duration: 0.8, delay: 0.5 + delay }, scale: { duration: 0.8, delay: 0.5 + delay, ease: EASE }, y: { duration: dur, repeat: Infinity, ease: "easeInOut", delay } }}>
      {children}
    </motion.div>
  );
}

/** Button/anchor with hover + tap micro-interaction. */
export function MotionLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <motion.a href={href} className={className} whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2, ease: EASE }}>{children}</motion.a>;
}
