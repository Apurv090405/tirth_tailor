"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Fabric curtain that lifts away on every page change. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="bandhani pointer-events-none fixed inset-0 z-[90] bg-maroon"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.div
          className="absolute inset-0 grid place-items-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <span lang="gu" className="font-gu text-4xl font-bold text-gold-soft">તીર્થ ટેલર</span>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}>
        {children}
      </motion.div>
    </>
  );
}
