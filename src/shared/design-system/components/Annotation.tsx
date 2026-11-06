import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef, type ReactNode } from 'react';

import { drawTransition, duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

type Trigger = { delay?: number; onView?: boolean };

function usePlay<T extends Element>({ onView }: Trigger) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  return { ref, reduce: Boolean(reduce), play: !onView || inView };
}

const stroke = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const;

export function Underline({
  children,
  delay = 0,
  onView,
  width = 3,
  className,
}: Trigger & { children: ReactNode; width?: number; className?: string }) {
  const { ref, reduce, play } = usePlay<HTMLSpanElement>({ onView });
  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      {children}
      {/* Revelação por clip-path (não pathLength): com o SVG esticado e traço não escalável, o dash sai errado. */}
      <motion.svg
        aria-hidden
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.14em] left-[-2%] h-[0.22em] w-[104%] overflow-visible text-carmine"
        initial={reduce ? false : { clipPath: 'inset(-50% 100% -50% 0)' }}
        animate={play ? { clipPath: 'inset(-50% 0% -50% 0)' } : undefined}
        transition={drawTransition(delay)}
      >
        <path d="M2 6 C 40 3, 80 8, 120 5 S 180 3, 198 5" stroke="currentColor" strokeWidth={width} {...stroke} />
      </motion.svg>
    </span>
  );
}

/** O pai precisa ser `relative`. */
export function Bracket({ delay = 0, onView, className }: Trigger & { className?: string }) {
  const { ref, reduce, play } = usePlay<HTMLSpanElement>({ onView });
  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={cn(
        'pointer-events-none absolute top-0 block h-full w-2.5 rounded-[1px] border-y-[3px] border-l-[3px] border-blue',
        className,
      )}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
      animate={play ? { clipPath: 'inset(0 0 0% 0)' } : undefined}
      transition={{ duration: duration.stroke, ease: easing.settle, delay }}
    />
  );
}

export function Circle({
  children,
  delay = 0,
  onView,
  className,
}: Trigger & { children: ReactNode; className?: string }) {
  const { ref, reduce, play } = usePlay<HTMLSpanElement>({ onView });
  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[14%] -inset-y-[22%] h-[144%] w-[128%] overflow-visible text-carmine"
      >
        <motion.path
          d="M104 6 C 160 4, 196 20, 194 42 C 192 66, 140 76, 96 75 C 46 74, 6 62, 6 40 C 6 18, 48 5, 112 9"
          stroke="currentColor"
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={drawTransition(delay, duration.circle)}
        />
      </svg>
    </span>
  );
}

// steps(14, end): a nota aparece em 14 saltos, como letra sendo escrita.
const write = (t: number) => Math.min(1, Math.floor(t * 14) / 14);

/** Decorativa: o conteúdo essencial sempre existe também em texto normal. */
export function Note({
  children,
  delay = 0,
  onView,
  className,
}: Trigger & { children: ReactNode; className?: string }) {
  const { ref, reduce, play } = usePlay<HTMLSpanElement>({ onView });
  return (
    <motion.span
      ref={ref}
      className={cn('block hand text-note text-carmine-text', className)}
      initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
      animate={play ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
      transition={{ duration: duration.note, ease: write, delay }}
    >
      {children}
    </motion.span>
  );
}
