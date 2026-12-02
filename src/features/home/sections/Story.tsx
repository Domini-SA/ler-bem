import { motion } from 'motion/react';

import cadernoImg from '@/assets/photos/caderno-canetas.jpg';
import cafeImg from '@/assets/photos/leitura-cafe.jpg';
import lapisImg from '@/assets/photos/lapis-no-livro.jpg';
import leituraImg from '@/assets/photos/leitura-maos.jpg';
import { audience, author, method, pack, problem, sample, weeks } from '@/shared/content';
import { ContentRow, Reveal, SamplePage, Section, Underline } from '@/shared/design-system';
import { duration, revealVariants } from '@/shared/motion/tokens';

export function Problem() {
  return (
    <Section
      id="problema"
      eyebrow={problem.eyebrow}
      title={problem.title.map((t) => (
        <span key={t} className="block">
          {t}
        </span>
      ))}
      intro={problem.body}
      note={problem.note}
    >
      <Reveal i={3} className="mt-10 max-w-[42.5rem]">
        <img
          src={leituraImg}
          alt="Mãos segurando um livro aberto ao ar livre, no fim da tarde"
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover"
        />
      </Reveal>
    </Section>
  );
}

export function Method() {
  return (
    <Section id="metodo" eyebrow={method.eyebrow} title={method.title}>
      <Reveal i={2} className="mt-8">
        <img
          src={lapisImg}
          alt="Lápis apoiado no meio de um livro aberto, em preto e branco"
          width={1024}
          height={769}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-[center_60%] md:aspect-[21/9]"
        />
      </Reveal>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {weeks.map((w, i) => (
          <motion.li
            key={w.n}
            variants={revealVariants}
            custom={i}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="label text-graphite-text">Semana {w.n}</p>
            <p className="mt-2 font-serif text-display-m italic">
              <Underline onView delay={0.2 + i * duration.stagger}>
                {w.word}
              </Underline>
            </p>
            <p className="mt-4 max-w-[17rem] text-body-s">{w.body}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

export function Pack() {
  return (
    <Section id="pacote" eyebrow={pack.eyebrow} title={pack.title}>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,46rem)_minmax(0,1fr)] lg:gap-12">
        <ul className="border-b border-rule">
          {pack.items.map((it, i) => (
            <motion.li
              key={it.title}
              variants={revealVariants}
              custom={i * 0.6}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.6 }}
            >
              <ContentRow title={it.title} sub={it.sub} format={it.format} />
            </motion.li>
          ))}
        </ul>
        <Reveal i={2} className="lg:pt-4">
          <img
            src={cadernoImg}
            alt="Caderno pautado aberto com três canetas sobre a página"
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="aspect-[3/2] w-full object-cover"
          />
        </Reveal>
      </div>
      <p className="mt-5 text-body-s text-graphite-text">{pack.note}</p>
    </Section>
  );
}

export function Sample() {
  return (
    <Section id="amostra" eyebrow={sample.eyebrow} title={sample.title}>
      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] md:gap-12">
        <SamplePage onView start={0.1} />
        <div>
          {sample.steps.map((s, i) => (
            <Reveal key={s.title} i={i + 1} className="mb-7">
              <h3 className="font-serif text-heading-m font-semibold">{s.title}</h3>
              <p className="mt-2 max-w-[24rem] text-body-m">{s.body}</p>
            </Reveal>
          ))}
          <p className="text-body-s text-graphite-text">{sample.source}</p>
        </div>
      </div>
    </Section>
  );
}

export function Audience() {
  const col = (title: string, items: string[], yes: boolean, i: number) => (
    <Reveal i={i}>
      <h3 className="font-serif text-heading-m font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2 text-body-m">
            <span aria-hidden>—</span>
            <span>
              <span className="sr-only">{yes ? 'Sim: ' : 'Não: '}</span>
              {t}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
  return (
    <Section id="para-quem" eyebrow={audience.eyebrow} title={audience.title}>
      <div className="mt-8 grid max-w-[48rem] gap-10 md:grid-cols-2">
        {col(audience.yes.title, audience.yes.items, true, 2)}
        {col(audience.no.title, audience.no.items, false, 3)}
      </div>
      <Reveal i={4} className="mt-10 max-w-[48rem]">
        <img
          src={cafeImg}
          alt="Vista de cima: mãos folheando uma revista ao lado de uma xícara de chá e uma tigela de granola"
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
        />
      </Reveal>
    </Section>
  );
}

// Sem foto de banco: o quadro tracejado fica até existir um retrato real do autor.
export function Author() {
  return (
    <Section id="autor" eyebrow={author.eyebrow} title={author.name}>
      <div className="mt-6 grid gap-6 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
        <Reveal i={2}>
          <div className="grid aspect-[4/5] w-34 place-items-center border border-dashed border-graphite p-3 text-center text-[0.75rem] text-graphite-text">
            {author.photo}
          </div>
        </Reveal>
        <Reveal i={3}>
          <p className="text-body-s font-semibold">{author.role}</p>
          <p className="mt-2 max-w-[32rem] text-body-m">{author.bio}</p>
        </Reveal>
      </div>
    </Section>
  );
}
