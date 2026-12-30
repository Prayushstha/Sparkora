import { Expand, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Product } from '../../types/product';
import { ProductImage } from './ProductImage';

export function ProductGallery({ product }: { product: Product }) {
  const [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = product.photo ? [product.photo, ...(product.additionalPhotos ?? [])] : [];
  const current = { ...product, photo: photos[index] };
  return (
    <div className="min-w-0">
      <div className="relative mx-auto h-[min(78vw,23rem)] md:h-[clamp(25rem,42vw,39rem)]">
        <ProductImage product={current} eager />
        {current.photo && (
          <button
            className="icon-button absolute right-3 bottom-3 rounded-full border border-border bg-surface shadow-surface"
            aria-label="Enlarge product photograph"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <Expand size={19} />
          </button>
        )}
      </div>
      {photos.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              aria-label={`View photo ${i + 1}`}
              aria-pressed={i === index}
              className="size-16 cursor-pointer border border-border aria-pressed:border-primary"
              onClick={() => select(i)}
            >
              <img src={photo.src} className="size-full object-contain" alt={photo.alt} />
            </button>
          ))}
        </div>
      )}
      {current.photo && (
        <dialog
          ref={dialog}
          aria-label={product.name}
          className="m-auto h-[92dvh] max-h-[96dvh] w-[96vw] max-w-5xl bg-surface text-foreground backdrop:bg-scrim"
        >
          <button
            className="icon-button absolute top-2 right-2 rounded-full bg-surface"
            aria-label="Close photograph"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          <ProductImage product={current} eager />
        </dialog>
      )}
    </div>
  );
}
