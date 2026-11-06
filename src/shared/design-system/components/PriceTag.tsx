import { PRICE, PRICE_A11Y, pricing } from '@/shared/content';

import { cn } from '../cn';
import { Circle } from './Annotation';

export function PriceTag({ size = 'large', className }: { size?: 'large' | 'compact'; className?: string }) {
  if (size === 'compact') {
    return (
      <div className={cn('flex items-baseline gap-2', className)}>
        <span className="display text-heading-m" aria-label={PRICE_A11Y}>
          {PRICE}
        </span>
        <span className="text-body-s text-graphite-text">{pricing.tagSub}</span>
      </div>
    );
  }
  return (
    <div className={cn('border border-rule bg-surface px-6 py-6', className)}>
      <p className="label text-graphite-text">{pricing.tagLabel}</p>
      <p className="mt-4 pl-3 display text-price" aria-label={PRICE_A11Y}>
        <Circle onView>{PRICE}</Circle>
      </p>
      <p className="mt-4 max-w-[14rem] text-body-s text-graphite-text">{pricing.tagSub}</p>
    </div>
  );
}
