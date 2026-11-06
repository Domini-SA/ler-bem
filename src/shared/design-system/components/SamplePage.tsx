import { samplePage } from '@/shared/content';

import { cn } from '../cn';
import { Bracket, Note, Underline } from './Annotation';

/** `start`: segundos até a primeira marca. */
export function SamplePage({ start = 0, onView, className }: { start?: number; onView?: boolean; className?: string }) {
  return (
    <figure
      className={cn(
        'flex flex-col bg-surface px-6 pt-7 pb-5 shadow-[0_10px_30px_rgb(34_32_28/0.08),0_1px_2px_rgb(34_32_28/0.06)] md:px-7',
        className,
      )}
    >
      <p className="label text-graphite-text">{samplePage.head}</p>
      <blockquote className="mt-4 font-serif text-sample">
        <p>
          {samplePage.before}
          <Underline delay={start} onView={onView} width={2.5}>
            {samplePage.marked}
          </Underline>
          {samplePage.after}
          <span className="relative mt-0 block">
            <Bracket delay={start + 0.5} onView={onView} className="-left-5 md:-left-6" />
            {samplePage.bracketed}
          </span>
        </p>
      </blockquote>
      <figcaption className="mt-10 md:mt-14">
        <Note delay={start + 0.85} onView={onView} className="text-[1.0625rem] leading-snug">
          {samplePage.note[0]}
          <br />
          {samplePage.note[1]}
        </Note>
        <p className="mt-8 text-[0.75rem] text-graphite-text">{samplePage.foot}</p>
      </figcaption>
    </figure>
  );
}
