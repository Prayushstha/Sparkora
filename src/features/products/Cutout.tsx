import { useId } from 'react';
import type { ProductPhoto } from '../../types/product';

export function Cutout({
  photo,
  shape,
  onError,
}: {
  photo: ProductPhoto;
  shape: { viewBox: string; path: string };
  onError: () => void;
}) {
  const id = useId();
  return (
    <svg className="size-full" viewBox={shape.viewBox} role="img" aria-label={photo.alt}>
      <defs>
        <clipPath id={id}>
          <path d={shape.path} />
        </clipPath>
      </defs>
      <image
        onError={onError}
        href={photo.src}
        width="100%"
        height="100%"
        clipPath={`url(#${id})`}
      />
    </svg>
  );
}
