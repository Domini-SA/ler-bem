import { cta, hero, weeks } from '@/shared/content';
import { Bracket, ButtonLink, cn, container, Note, SamplePage, Underline } from '@/shared/design-system';
import { HERO } from '@/shared/motion/tokens';

// Headline, texto e CTA não animam (LCP e "texto sempre legível"); só as marcas a lápis entram por cima.
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-paper">
      <div
        className={cn(
          container,
          'margin-rule relative grid gap-12 pt-10 pb-14 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:pt-16',
        )}
      >
        <Note delay={HERO.note} className="absolute top-20 left-8 hidden w-28 -rotate-2 text-[1.0625rem] lg:block">
          {hero.note.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </Note>

        <div>
          <div className="relative">
            <Bracket delay={HERO.bracket} className="-left-5 hidden md:block lg:-left-6" />
            <h1 id="hero-title" className="display text-display-xl">
              {hero.title.map((t, i) => (
                <span key={t} className={cn(i === 0 && 'block', i === 1 && 'md:block')}>
                  {t}
                </span>
              ))}
              <Underline delay={HERO.underline} width={5}>
                {hero.underlined}
              </Underline>
              {hero.titleEnd}
            </h1>
          </div>
          <p className="mt-7 max-w-[34rem] text-body-l">
            <span className="hidden md:inline">{hero.body}</span>
            <span className="md:hidden">{hero.bodyShort}</span>
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-12">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="text-body-s text-graphite-text">
              {hero.meta[0]}
              <span className="sm:hidden"> · </span>
              <br className="hidden sm:block" />
              {hero.meta[1]}
            </p>
          </div>
          <Note delay={HERO.note} className="mt-6 lg:hidden">
            {hero.note.join(' ')}
          </Note>
          <ol className="mt-12 hidden grid-cols-4 gap-6 md:grid" aria-label="As 4 semanas">
            {weeks.map((w) => (
              <li key={w.n}>
                <p className="label text-graphite-text">Semana {w.n}</p>
                <p className="mt-2 font-serif text-heading-m italic">{w.word}</p>
              </li>
            ))}
          </ol>
        </div>

        <SamplePage start={HERO.note + 0.5} className="hidden md:flex md:max-w-[24rem] lg:mt-2 lg:max-w-none" />
      </div>
    </section>
  );
}
