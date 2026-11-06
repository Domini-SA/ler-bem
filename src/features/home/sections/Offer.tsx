import { useState } from 'react';

import { cta, faq, finalCta, pricing } from '@/shared/content';
import { ButtonLink, cn, container, FaqItem, PriceTag, Reveal, Section } from '@/shared/design-system';

export function Pricing() {
  return (
    <Section id="price" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
        <Reveal i={2} className="md:w-[17rem] md:shrink-0">
          <PriceTag />
        </Reveal>
        <Reveal i={3} className="md:pt-5">
          <ButtonLink href="/checkout" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
          <p className="mt-4 max-w-[30rem] text-body-s">{pricing.guarantee}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="perguntas" eyebrow={faq.eyebrow} title={faq.title}>
      <Reveal i={2} className="mt-6 max-w-[42.5rem] border-b border-rule">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </Reveal>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="bg-ink text-on-ink">
      <div className={cn(container, 'py-16 md:py-24')}>
        <Reveal as="h2" id="final-title" className="display text-display-l">
          {finalCta.title}
        </Reveal>
        <Reveal as="p" i={1} className="mt-3 text-body-l">
          {finalCta.body}
        </Reveal>
        <Reveal i={2} className="mt-7">
          <ButtonLink href="/checkout" variant="inverse">
            {cta}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
