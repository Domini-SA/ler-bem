import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos.
export const duration = {
  fast: 0.16,
  stroke: 0.4,
  draw: 0.6,
  note: 0.7,
  annotation: 0.45,
  circle: 0.5,
  stagger: 0.18,
} as const;

export const easing = {
  pencil: [0.65, 0, 0.35, 1],
  settle: [0.33, 1, 0.68, 1],
  out: 'easeOut',
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/*
 * Storyboard do hero (05): o texto não anima. t=250 ms o sublinhado sob "quase nada" começa (600 ms);
 * t=750 ms o colchete abre na margem (400 ms); t=1.100 ms a nota "se escreve" (700 ms, steps(14)).
 */
export const HERO = { underline: 0.25, bracket: 0.75, note: 1.1 } as const;

export const drawTransition = (delay = 0, d: number = duration.draw): Transition => ({
  duration: d,
  ease: easing.pencil,
  delay,
});

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.annotation, ease: easing.settle, delay: i * 0.07 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.3, ease: easing.settle } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: easing.linear } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.annotation, ease: easing.settle } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05 } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 6 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.fast, ease: easing.out } },
};
