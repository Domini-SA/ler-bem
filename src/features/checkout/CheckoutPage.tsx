import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import { checkout, PRICE_CENTS, PRODUCT } from '@/shared/content';
import { Button, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

// O cartão é digitado na página hospedada do provedor; o retorno é /thanks?ref=….
export function CheckoutPage() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const reduce = useReducedMotion();

  const pay = async () => {
    if (sending) return;
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  return (
    <main id="content" className={cn(container, 'margin-rule min-h-[calc(100svh-4rem)] pt-8 pb-20 md:pt-14')}>
      <div className="max-w-[32rem]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-body-s text-graphite-text underline-offset-4 hover:text-ink hover:underline"
        >
          {checkout.back}
        </Link>
        <h1 className="mt-4 label text-graphite-text">{checkout.brand}</h1>

        <div className="mt-4 flex items-baseline justify-between gap-4 bg-surface px-4 py-4">
          <p className="text-heading-s font-semibold">{PRODUCT}</p>
          <p className="text-heading-s font-semibold whitespace-nowrap">{PRICE_CENTS}</p>
        </div>
        <p className="mt-3 text-body-s text-graphite-text">
          {checkout.order} <span className="font-semibold text-ink tabular-nums">{ref}</span>
        </p>
        <p className="mt-4 text-body-m">{checkout.body}</p>

        <AnimatePresence>
          {error && (
            <motion.p
              role="alert"
              className="mt-5 overflow-hidden border border-carmine bg-surface px-4 py-3 text-body-s font-semibold text-carmine-text"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: duration.fast, ease: easing.out }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <Button
          onClick={pay}
          disabled={sending}
          aria-busy={sending}
          className={cn('mt-6 w-full', sending && 'disabled:bg-disabled-bg disabled:text-ink')}
        >
          {sending ? (
            <>
              <motion.span
                aria-hidden
                className="size-4 rounded-full border-2 border-ink/25 border-t-ink"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
              {/* Texto além do spinner: com reduced motion o spinner fica parado. */}
              <span role="status">{checkout.opening}</span>
            </>
          ) : (
            checkout.pay
          )}
        </Button>

        <p className="mt-4 text-body-s text-graphite-text">
          {checkout.terms[0]}
          <Link href="/termos" className="underline underline-offset-4 hover:text-ink">
            {checkout.terms[1]}
          </Link>
          {checkout.terms[2]}
          <Link href="/reembolso" className="underline underline-offset-4 hover:text-ink">
            {checkout.terms[3]}
          </Link>
          {checkout.terms[4]}
        </p>
        <p className="mt-2 text-body-s text-graphite-text">{checkout.note}</p>
      </div>
    </main>
  );
}
