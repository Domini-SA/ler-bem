import { CONTACT, FAMILY, footer, nav } from '@/shared/content';
import { Link } from '@/shared/router';

export function Footer() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1.4fr] md:px-10 lg:px-16">
        <div>
          <p className="font-serif text-[1.5rem] italic">{nav.brand}</p>
          <p className="mt-2 text-body-s text-on-ink/80">
            {footer.family}{' '}
            {FAMILY.map((f, i) => (
              <span key={f.href}>
                {i > 0 && ' · '}
                <a href={f.href} rel="noopener" className="underline-offset-4 hover:underline">
                  {f.label}
                </a>
              </span>
            ))}
          </p>
        </div>
        <ul className="text-body-s">
          {footer.legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="text-body-s text-on-ink/80">
          <a href={`mailto:${CONTACT}`} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
            {footer.contact}
          </a>
          <p className="mt-1">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
