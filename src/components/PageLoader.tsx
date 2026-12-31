import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const isShown = visible && !prefersReducedMotion;

  return (
    <AnimatePresence>
      {isShown && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0D] px-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <img
              src="/logo-mark.png"
              alt="Michael Debe"
              className="w-28 sm:w-32 h-auto object-contain"
            />
            <div className="w-40 h-px bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full bg-[#287BFF]"
              />
            </div>
            <span className="font-mono-tech text-[10px] tracking-[0.26em] uppercase text-[#92959D]">
              Michael Debe
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
