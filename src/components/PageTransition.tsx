"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, Variants, Transition } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * PageTransition Component - Optimized for LCP
 *
 * Key optimizations:
 * 1. Children render immediately (no opacity:0 on first mount)
 * 2. Overlay animations don't block content paint
 * 3. Reduced animation durations for subsequent navigations
 * 4. First mount skips all animations to prioritize LCP
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isFirstMount, setIsFirstMount] = useState(true);
  const hasNavigated = useRef(false);

  useEffect(() => {
    // Mark as not first mount immediately - no delay
    setIsFirstMount(false);
  }, []);

  // Track if we've navigated away from initial page
  useEffect(() => {
    if (!isFirstMount) {
      hasNavigated.current = true;
    }
  }, [pathname, isFirstMount]);

  const overlayVariants: Variants = {
    initial: { scaleY: 1 },
    animate: { scaleY: 0 },
    exit: { scaleY: 1 },
  };

  // Faster transitions for better perceived performance
  const animateTransition: Transition = {
    duration: 0.4,
    ease: [0.22, 1, 0.36, 1],
  };

  const exitTransition: Transition = {
    duration: 0.3,
    ease: [0.22, 1, 0.36, 1],
  };

  const contentVariants: Variants = {
    initial: (skipAnimation: boolean) => ({
      // On first mount, show content immediately (no fade-in delay)
      opacity: skipAnimation ? 1 : 0,
      y: skipAnimation ? 0 : 30,
    }),
    animate: {
      opacity: 1,
      y: 0,
      transition: animateTransition,
    },
    exit: {
      opacity: 0,
      y: -30,
      transition: exitTransition,
    },
  };

  // Skip all animations on first mount to prioritize LCP
  if (isFirstMount) {
    return <div>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={contentVariants}
        custom={!hasNavigated.current}
        className="overflow-hidden"
      >
        {children}

        {/* Animated overlay for page transitions - only on navigation */}
        {hasNavigated.current && (
          <>
            <motion.div
              variants={overlayVariants}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-0 bg-kapita-1 origin-top z-50"
            />

            <motion.div
              variants={overlayVariants}
              transition={{
                duration: 0.5,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-0 bg-kapita-3 origin-top z-40"
            />

            <motion.div
              variants={overlayVariants}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-0 bg-kapita-4 origin-top z-30"
            />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
