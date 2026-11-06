import { AnimatePresence, motion } from 'motion/react';
import { useId } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-t border-rule">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-6 py-5 text-left text-heading-s font-semibold md:py-6"
        >
          {q}
          <span aria-hidden className="relative size-3 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-carmine-text" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1px)] w-0.5 bg-carmine-text"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.fast, ease: easing.out }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.fast, ease: easing.out }}
          >
            <p className="max-w-[42rem] pb-6 text-body-m text-graphite-text">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
