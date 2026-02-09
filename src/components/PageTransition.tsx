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

  useEffect(() => {
    setMounted(true);
  }, []);

  // Content transition variants - snappy but smooth
  const contentVariants: Variants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1] as const,
        delay: 0.2 // Slightly increased to match new curtain timing
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] as const }
    },
  };

  const overlayVariants: Variants = {
    initial: { scaleY: 1 },
    animate: { scaleY: 0 },
    exit: { scaleY: 1 },
  };

  // Sharper ease for the curtain move
  const curtainTransition = {
    duration: 0.55,
    ease: [0.645, 0.045, 0.355, 1] as const, // easeInOutQuart for a more premium "pop"
  };

  if (!mounted) return <>{children}</>;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={contentVariants}
        className="relative"
      >
        {children}

        {/* Triple Layer Curtain - Optimized Timing */}
        {/* Layer 1 - Brand Blue */}
        <motion.div
          variants={overlayVariants}
          transition={{
            ...curtainTransition,
            delay: 0.1, // Small base delay before going up
          }}
          className="fixed inset-0 bg-kapita-3 origin-top z-[10000] pointer-events-none"
        />

        {/* Layer 2 - Brand Orange */}
        <motion.div
          variants={overlayVariants}
          transition={{
            ...curtainTransition,
            delay: 0.15, // Base delay + staggered offset
          }}
          className="fixed inset-0 bg-kapita-4 origin-top z-[9999] pointer-events-none"
        />

        {/* Layer 3 - Brand Blue */}
        <motion.div
          variants={overlayVariants}
          transition={{
            ...curtainTransition,
            delay: 0.2, // Base delay + staggered offset
          }}
          className="fixed inset-0 bg-kapita-3 origin-top z-[9998] pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
