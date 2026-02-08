"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * PageTransition Component - Optimized for LCP Performance
 * 
 * CRITICAL: Content renders immediately. Animations only on subsequent navigation.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const hasNavigated = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      hasNavigated.current = true;
    }
  }, [pathname, mounted]);

  // Content always visible - animations only on navigation
  const contentVariants: Variants = {
    initial: hasNavigated.current
      ? { opacity: 0, y: 15 }
      : { opacity: 1, y: 0 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
    },
    exit: {
      opacity: 0,
      y: -15,
      transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
    },
  };

  const overlayVariants: Variants = {
    initial: { scaleY: 1 },
    animate: { scaleY: 0 },
    exit: { scaleY: 1 },
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={contentVariants}
      >
        {children}

        {/* Overlay only after navigation */}
        {hasNavigated.current && (
          <motion.div
            variants={overlayVariants}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-kapita-1 origin-top z-50 pointer-events-none"
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
