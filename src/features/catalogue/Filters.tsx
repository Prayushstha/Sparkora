import { SlidersHorizontal, X } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import type { Category } from '../../types/product';
import { clearFilters, type Filters } from './catalogue';

interface FilterProps {
  categories: Category[];
  brands: string[];
  filters: Filters;
  apply: (values: Partial<Filters>) => void;
}

export function FilterForm({ categories, brands, filters, apply }: FilterProps) {
  const [invalid, setInvalid] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const min = String(form.get('min'));
    const max = String(form.get('max'));
    if (min && max && Number(min) > Number(max)) {
      setInvalid(true);
      return;
    }
    apply({
      min,
      max,
      category: String(form.get('category')),
      stock: String(form.get('stock')),
      brands: form.getAll('brand').map(String),
    });
  }
  return (
    <form onSubmit={submit} className="space-y-6 text-sm">
      <fieldset>
        <legend className="mb-2 font-semibold">Category</legend>
        {[{ slug: '', name: 'All categories' }, ...categories].map(({ slug, name }) => (
          <label
            key={slug}
            className="flex min-h-10 cursor-pointer scroll-mb-24 items-center gap-3"
          >
            <input
              type="radio"
              className="size-4"
              name="category"
              value={slug}
              defaultChecked={slug === filters.category}
            />
            {name}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold">Brand</legend>
        {brands.map((brand) => (
          <label
            key={brand}
            className="flex min-h-10 cursor-pointer scroll-mb-24 items-center gap-3"
          >
            <input
              className="size-4"
              type="checkbox"
              name="brand"
              value={brand}
              defaultChecked={filters.brands.includes(brand)}
            />
            {brand}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-semibold">Price range (NPR)</legend>
        <div className="flex gap-3">
          {(['min', 'max'] as const).map((bound) => (
            <label key={bound} className="min-w-0 flex-1 text-xs text-muted">
              {bound === 'min' ? 'Minimum' : 'Maximum'}
              <input
                className="field mt-1 px-2"
                type="number"
                min="0"
                max={Number.MAX_SAFE_INTEGER}
                inputMode="numeric"
                name={bound}
                defaultValue={filters[bound]}
                aria-invalid={invalid}
                onChange={() => setInvalid(false)}
              />
            </label>
          ))}
        </div>
        {invalid && (
          <p className="feedback mt-2" role="alert">
            Maximum must be at least the minimum.
          </p>
        )}
      </fieldset>
      <label className="block font-semibold">
        Availability
        <select name="stock" className="field mt-2 font-normal" defaultValue={filters.stock}>
          <option value="">All products</option>
          <option value="in">In stock</option>
          <option value="out">Out of stock</option>
        </select>
      </label>
      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface py-3 lg:static">
        <button type="submit" className="button flex-1">
          Apply filters
        </button>
        <button
          type="button"
          className="min-h-control cursor-pointer px-2 underline underline-offset-4"
          onClick={() => apply(clearFilters)}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export function MobileFilters(props: FilterProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [version, setVersion] = useState(0);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex min-h-control cursor-pointer items-center gap-2 text-sm font-semibold"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        <SlidersHorizontal size={18} />
        Filters
      </button>
      <dialog
        ref={dialog}
        aria-label="Product filters"
        onClose={() => setVersion((n) => n + 1)}
        className="ml-auto h-dvh max-h-dvh w-96 max-w-[94vw] bg-surface px-5 text-foreground backdrop:bg-scrim"
      >
        <div className="mb-4 flex items-center justify-between border-b border-border py-3">
          <h2 className="text-subheading">Filters</h2>
          <button
            className="icon-button"
            aria-label="Close filters"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <FilterForm
          key={version}
          {...props}
          apply={(values) => {
            dialog.current?.close();
            props.apply(values);
          }}
        />
      </dialog>
    </div>
  );
}
