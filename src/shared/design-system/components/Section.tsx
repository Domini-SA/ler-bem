import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Note } from './Annotation';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

export const container = 'mx-auto w-full max-w-[90rem] pr-6 pl-12 md:pr-10 lg:pr-20 lg:pl-48';

export function Section({
  id,
  eyebrow,
  title,
  intro,
  note,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn('border-t border-rule bg-paper', className)}
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <div className={cn(container, 'margin-rule relative py-16 md:py-24')}>
        {/* A nota fica na margem no desktop e abaixo do parágrafo no mobile. */}
        {note && (
          <Note onView className="absolute top-24 left-4 hidden w-32 -rotate-3 text-[1.0625rem] lg:block">
            {note}
          </Note>
        )}
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        {title && (
          <Reveal
            as="h2"
            i={1}
            id={id ? `${id}-title` : undefined}
            className="mt-4 max-w-[52rem] display text-display-l"
          >
            {title}
          </Reveal>
        )}
        {intro && (
          <Reveal as="p" i={2} className="mt-5 max-w-[42.5rem] text-body-l">
            {intro}
          </Reveal>
        )}
        {note && (
          <Note onView className="mt-4 lg:hidden">
            {note}
          </Note>
        )}
        {children}
      </div>
    </section>
  );
}
