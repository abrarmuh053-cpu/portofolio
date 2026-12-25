"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed bottom-6 left-1/2 z-[120] inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--btn-bg)] px-4 py-2 font-mono text-xs font-medium text-[var(--btn-text)] shadow-2xl"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
