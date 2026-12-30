import { ArrowLeft, ArrowRight } from 'lucide-react';

export function CarouselControls({
  index,
  labels,
  select,
}: {
  index: number;
  labels: string[];
  select: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        className="icon-button rounded-full border border-control"
        type="button"
        aria-label="Previous slide"
        onClick={() => select((index + labels.length - 1) % labels.length)}
      >
        <ArrowLeft size={18} />
      </button>
      <div className="flex">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-label={`Show ${label}`}
            aria-current={index === i ? 'true' : undefined}
            className="group grid h-11 w-8 cursor-pointer place-items-center"
            onClick={() => select(i)}
          >
            <span className="h-0.5 w-7 rounded-full bg-control transition-colors group-hover:bg-primary group-aria-current:h-1 group-aria-current:bg-primary" />
          </button>
        ))}
      </div>
      <button
        className="icon-button rounded-full border border-control"
        type="button"
        aria-label="Next slide"
        onClick={() => select((index + 1) % labels.length)}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
