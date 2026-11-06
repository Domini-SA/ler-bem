import { useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn } from '@/shared/design-system';
import { Link, usePathname } from '@/shared/router';

export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-rule bg-paper transition-shadow duration-(--motion-duration-fast)',
        scrolled && 'shadow-[0_6px_18px_rgb(34_32_28/0.06)]',
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        {nav.skip}
      </a>
      <div className="mx-auto flex w-full max-w-[90rem] items-center justify-between gap-6 px-6 py-2.5 md:px-10 md:py-4 lg:px-16">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-serif text-[1.375rem] italic md:text-[1.5rem]"
          aria-label={`${nav.brand} — início`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-8">
          <ul className="hidden items-center gap-7 md:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={onHome ? l.href : `/${l.href}`}
                  className="relative inline-flex min-h-11 items-center text-body-s after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-carmine after:transition-transform after:duration-(--motion-duration-fast) hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {path !== '/checkout' && (
            <ButtonLink href="/checkout" size="sm" className="px-4 md:px-6">
              <span className="hidden md:inline">{nav.cta}</span>
              <span className="md:hidden">{nav.ctaShort}</span>
            </ButtonLink>
          )}
        </nav>
      </div>
    </header>
  );
}
