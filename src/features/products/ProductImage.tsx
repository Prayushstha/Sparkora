import { Cutout } from './Cutout';
import { silhouettes } from './silhouettes';
import { useState } from 'react';
import type { Product } from '../../types/product';
import './media.css';

function BotanicalPlaceholder({ category }: { category: string }) {
  const petals =
    category === 'makeup' ? 8 : category === 'fragrance' ? 5 : category === 'haircare' ? 12 : 6;
  return (
    <svg
      className="h-[85%] w-full"
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="177" opacity=".35" />
      <circle cx="200" cy="200" r="171" opacity=".2" />
      <g transform={`rotate(${petals * 7} 200 200)`}>
        {Array.from({ length: petals }, (_, i) => (
          <g key={i} transform={`rotate(${(360 * i) / petals} 200 200)`}>
            {Array.from({ length: 13 }, (_, j) => (
              <path
                key={j}
                d={`M200 195 C${130 + j * 4} 141 ${116 + j * 6} 69 200 ${39 + j * 3} C${271 - j * 4} 63 ${269 - j * 5} 157 200 195Z`}
                opacity={j === 0 ? 1 : 0.5}
              />
            ))}
          </g>
        ))}
      </g>
      <circle cx="200" cy="200" r="23" fill="var(--media)" />
      <circle cx="200" cy="200" r="15" strokeDasharray="1 2" strokeWidth="5" />
      <circle cx="200" cy="200" r="6" fill="currentColor" />
    </svg>
  );
}

export function ProductImage({
  product,
  eager = false,
  compact = false,
}: {
  product: Product;
  eager?: boolean;
  compact?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const { photo, category, name } = product;
  const shape = photo && silhouettes[photo.src];
  const available = photo && photo.src !== failedSrc;
  return (
    <div
      className="product-media"
      data-photo={available || undefined}
      data-category={category.slug}
    >
      {available && shape ? (
        <Cutout photo={photo} shape={shape} onError={() => setFailedSrc(photo.src)} />
      ) : available ? (
        <img
          className="size-full object-contain"
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={eager ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
          loading={eager ? 'eager' : 'lazy'}
          alt={photo.alt}
          onError={() => setFailedSrc(photo.src)}
        />
      ) : (
        <div
          className="flex size-full flex-col items-center justify-center"
          role="img"
          aria-label={`${name} — photo pending`}
        >
          <BotanicalPlaceholder category={category.slug} />
          {!compact && <span className="text-xs text-muted">Photo pending</span>}
        </div>
      )}
    </div>
  );
}
