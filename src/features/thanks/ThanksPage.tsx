import { ORDER_KEY } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { ButtonLink, Eyebrow, Note, ShortPage, Underline } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

// Só afirma pagamento quando o provedor devolve a referência (`ref` ou `session_id`). A liberação real vem do webhook.
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || savedOrderId();

  if (!paid) {
    return (
      <ShortPage>
        <div className="max-w-[40rem]">
          <ShortPage.Item>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-4 display text-display-l">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <ShortPage>
      <div className="max-w-[40rem]">
        <ShortPage.Item>
          <Eyebrow>{thanks.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 display text-display-l">
          {thanks.title[0]}
          <br />
          <Underline delay={0.3}>{thanks.title[1]}</Underline>
          {thanks.title[2]}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-6 text-body-l">
          <span role="status">{thanks.body}</span>
        </ShortPage.Item>
        {id && (
          <ShortPage.Item as="p" className="mt-2 text-body-s font-semibold tabular-nums">
            {thanks.order(id)}
          </ShortPage.Item>
        )}
        <ShortPage.Item className="mt-7">
          <ButtonLink href="/access">{thanks.cta}</ButtonLink>
        </ShortPage.Item>
        <Note delay={0.9} className="mt-5">
          {thanks.note}
        </Note>
      </div>
    </ShortPage>
  );
}
