"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, Variants, Transition } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isFirstMount, setIsFirstMount] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsFirstMount(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  const overlayVariants: Variants = {
    initial: { scaleY: 1 },
    animate: { scaleY: 0 },
    exit: { scaleY: 1 },
  };

  // Define transition configurations
  const animateTransition: Transition = {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  };

  const exitTransition: Transition = {
    duration: 0.4,
    ease: [0.22, 1, 0.36, 1],
  };

  const contentVariants: Variants = {
    initial: (isFirstRender: boolean) => ({
      opacity: isFirstRender ? 1 : 0,
      x: isFirstRender ? 0 : 0,
      y: isFirstRender ? 0 : 60,
    }),
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: animateTransition,
    },
    exit: {
      opacity: 0,
      x: 0,
      y: -60,
      transition: exitTransition,
    },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={contentVariants}
        custom={isFirstMount}
        className="overflow-hidden"
      >
        {children}

        {/* Animated overlay for page transitions */}
        <motion.div
          variants={overlayVariants}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 bg-kapita-1 origin-top z-50"
        />

        <motion.div
          variants={overlayVariants}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 bg-kapita-3 origin-top z-40"
        />

        <motion.div
          variants={overlayVariants}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 bg-kapita-4 origin-top z-30"
        />
      </motion.div>
    </AnimatePresence>
  );
}
