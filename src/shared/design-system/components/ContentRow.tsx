import type { ReactNode } from 'react';

import { cn } from '../cn';

export function ContentRow({
  title,
  sub,
  format,
  className,
}: {
  title: string;
  sub: string;
  format: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex items-start justify-between gap-6 border-t border-rule py-5 md:py-6', className)}>
      <div className="min-w-0">
        <h3 className="text-heading-s font-semibold">{title}</h3>
        <p className="mt-1 text-body-s text-graphite-text">{sub}</p>
      </div>
      <div className="shrink-0 pt-1 text-right">
        {typeof format === 'string' ? <span className="label text-[0.6875rem] text-blue-text">{format}</span> : format}
      </div>
    </div>
  );
}
