import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { PRICE_A11Y, stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

// Só aparece quando nenhum CTA da página (hero, preço, faixa final) nem o footer está na tela.
export function StickyBuyBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    ['#top', '#price', '#final', 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-surface px-6 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden"
          initial={reduce ? { opacity: 0 } : { y: '100%' }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: '100%' }}
          transition={{ duration: reduce ? 0.15 : duration.stroke, ease: easing.settle }}
        >
          <div className="flex items-center justify-between gap-4">
            <p>
              <span className="block display text-heading-m leading-none" aria-label={PRICE_A11Y}>
                {stickyBar.price}
              </span>
              <span className="text-[0.75rem] text-graphite-text">{stickyBar.sub}</span>
            </p>
            <ButtonLink href="/checkout" className="min-h-12 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
