import { notFound } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, Note } from '@/shared/design-system';

export function NotFoundPage() {
  return (
    <main id="content" className={cn(container, 'margin-rule min-h-[calc(100svh-5rem)] pt-14 pb-20 md:pt-24')}>
      <Eyebrow>{notFound.eyebrow}</Eyebrow>
      <h1 className="mt-4 max-w-[34rem] display text-display-l">
        {notFound.title[0]}
        <br />
        {notFound.title[1]}
      </h1>
      <Note delay={0.3} className="mt-1 text-[2rem]">
        ?
      </Note>
      <p className="mt-4 max-w-[30rem] text-body-l">{notFound.body}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">{notFound.home}</ButtonLink>
        <ButtonLink href="/access" variant="secondary">
          {notFound.library}
        </ButtonLink>
      </div>
    </main>
  );
}
