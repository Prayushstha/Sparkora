import { Minus, Plus } from 'lucide-react';
import { quantityLimit } from '../../features/cart/cart';

interface QuantityProps {
  label: string;
  quantity: number;
  onChange: (value: number) => void;
}

export function QuantitySelector({ label, quantity, onChange }: QuantityProps) {
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className="inline-flex items-center rounded-control border border-control text-sm"
    >
      <button
        type="button"
        className="icon-button"
        aria-label={`Decrease quantity of ${label}`}
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        <Minus size={16} />
      </button>
      <output className="w-7 text-center font-semibold tabular-nums">{quantity}</output>
      <button
        type="button"
        className="icon-button"
        aria-label={`Increase quantity of ${label}`}
        disabled={quantity >= quantityLimit}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
