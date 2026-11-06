import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { access, type LibraryItem } from '@/shared/content';
import { Button, ButtonLink, cn, ContentRow, Eyebrow, Note, ShortPage } from '@/shared/design-system';
import { duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * Estados de demonstração por URL: ?token=demo (link válido), ?token=expired, ?order=pending, ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'ana@exemplo.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico pode tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && <Sent email={sentTo} onBack={() => setSentTo(null)} />}
        {view === 'expired' && <Expired />}
        {view === 'empty' && <Empty />}
        {view === 'library' && current && (
          <Library
            session={current}
            failDownloads={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function Head({ eyebrow = access.eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <>
      <ShortPage.Item>
        <Eyebrow>{eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-4 display text-display-l">
        {title}
      </ShortPage.Item>
    </>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <ShortPage>
      <div className="max-w-[32rem]">
        <Head title={access.signIn.title} />
        <ShortPage.Item>
          <form noValidate onSubmit={submit} className="mt-6">
            <label htmlFor={id} className="mb-2 block text-body-s">
              {access.signIn.label}
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={access.signIn.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-err` : `${id}-note`}
              disabled={sending}
              className={cn(
                'block min-h-12 w-full border bg-surface px-4 text-body-m transition-[border-color,box-shadow] duration-(--motion-duration-fast) placeholder:text-graphite focus:border-focus focus:shadow-[0_0_0_1px_var(--color-focus)] focus:outline-none disabled:bg-disabled-bg',
                error ? 'border-carmine shadow-[0_0_0_1px_var(--color-carmine)]' : 'border-rule',
              )}
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  id={`${id}-err`}
                  className="mt-2 text-body-s text-carmine-text"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.fast }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <Button type="submit" disabled={sending} aria-busy={sending} className="mt-5 w-full">
              {sending ? access.signIn.sending : access.signIn.submit}
            </Button>
            <p id={`${id}-note`} className="mt-4 text-body-s text-graphite-text">
              {access.signIn.note}
            </p>
          </form>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Sent({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <ShortPage>
      <div className="max-w-[36rem]">
        <Head title={access.sent.title} />
        <ShortPage.Item as="p" className="mt-5 text-body-l">
          <span role="status">{access.sent.body(email)}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
          <Button variant="secondary" onClick={onBack}>
            {access.sent.other}
          </Button>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Expired() {
  return (
    <ShortPage>
      <div className="max-w-[36rem]">
        <Head title={access.expired.title} />
        <ShortPage.Item as="p" className="mt-5 text-body-l">
          {access.expired.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-7">
          <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

// Demonstração: ao atualizar, o pagamento "confirma" e a biblioteca abre.
function Empty() {
  const [checking, setChecking] = useState(false);
  function refresh() {
    setChecking(true);
    window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'ana@exemplo.com');
      navigate('/access', { replace: true });
    }, 1200);
  }
  return (
    <ShortPage>
      <div className="max-w-[32rem]">
        <Head title={access.empty.title} />
        <ShortPage.Item as="p" className="mt-5 text-body-l">
          {access.empty.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-7">
          <Button variant="secondary" onClick={refresh} disabled={checking} aria-busy={checking} className="w-full">
            {checking ? access.empty.checking : access.empty.refresh}
          </Button>
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-4 text-body-s text-graphite-text">
          {access.empty.support}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Library({
  session,
  onSignOut,
  failDownloads,
}: {
  session: Session;
  onSignOut: () => void;
  failDownloads: boolean;
}) {
  return (
    <ShortPage>
      <div className="max-w-[44rem]">
        <Head eyebrow={access.library.eyebrow} title={access.library.title} />
        <Note delay={0.4} className="mt-1">
          {access.library.next}
        </Note>
        <ShortPage.Item className="mt-3 flex flex-wrap items-center gap-x-3 text-body-s text-graphite-text">
          <span>{access.library.signedIn(session.email)}</span>
          <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4 hover:text-ink">
            {access.library.signOut}
          </button>
        </ShortPage.Item>
        <motion.ul variants={libraryList} className="mt-2 border-b border-rule">
          {access.library.items.map((it) => (
            <motion.li key={it.title} variants={libraryItem}>
              <ContentRow title={it.title} sub={it.sub} format={<Download item={it} fail={failDownloads} />} />
            </motion.li>
          ))}
        </motion.ul>
        <ShortPage.Item as="p" className="mt-5 text-body-s text-graphite-text">
          {access.library.changelog}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Download({ item, fail }: { item: LibraryItem; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'failed'>('idle');

  function run() {
    if (status === 'preparing') return;
    setStatus('preparing');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  const text = {
    idle: item.action,
    preparing: access.library.preparing,
    ready: access.library.ready,
    failed: access.library.failed,
  }[status];

  return (
    <button
      type="button"
      onClick={run}
      aria-label={`${item.action}: ${item.title}`}
      className={cn(
        'inline-flex min-h-11 items-start label text-[0.6875rem] text-blue-text underline-offset-4 hover:underline',
        status === 'failed' && 'text-carmine-text',
      )}
    >
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <span aria-hidden>{item.format} · </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          className="ml-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: duration.fast, ease: easing.out }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
