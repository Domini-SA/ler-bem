import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary' | 'inverse';
type Size = 'md' | 'sm';

const base =
  'group/btn inline-flex items-center justify-center rounded-sm text-center font-sans font-semibold whitespace-nowrap select-none transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-13 px-7 text-button',
  sm: 'min-h-11 px-5 text-body-s',
};

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-on-ink disabled:bg-disabled-bg disabled:text-disabled-text',
  secondary: 'border-2 border-ink bg-transparent text-ink disabled:border-disabled-bg disabled:text-disabled-text',
  inverse: 'border-2 border-on-ink bg-transparent text-on-ink',
};

function Label({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex items-center gap-2">
      {children}
      <span
        aria-hidden
        className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-carmine transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-pencil) group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100"
      />
    </span>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <Label>{children}</Label>
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string; onClick?: () => void }) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <Label>{children}</Label>
    </Link>
  );
}
