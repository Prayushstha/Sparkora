import { deliveries, payments } from '../../data/checkout';
import type { Delivery } from '../../types/order';
import { formatNpr } from '../products/samples';

interface OptionsProps {
  delivery: Delivery;
  selectDelivery: (option: Delivery) => void;
  paymentError?: string;
}

const row =
  'flex cursor-pointer items-center gap-3 rounded-control border border-border px-4 py-4 text-sm has-checked:border-primary has-checked:bg-background';
export function CheckoutOptions({ delivery, selectDelivery, paymentError }: OptionsProps) {
  return (
    <>
      <fieldset className="min-w-0 space-y-2">
        <legend className="mb-3 font-display text-subheading font-semibold">Delivery method</legend>
        {deliveries.map((option) => (
          <label key={option.id} className={row}>
            <input
              className="size-4"
              type="radio"
              name="delivery"
              value={option.id}
              checked={delivery.id === option.id}
              onChange={() => selectDelivery(option)}
            />
            {option.label}
            <span className="ml-auto font-semibold">{formatNpr(option.fee)}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="min-w-0 space-y-2">
        <legend className="mb-3 font-display text-subheading font-semibold">Payment method</legend>
        {payments.map((option) => (
          <label key={option.id} className={row}>
            <input
              className="size-4 scroll-mt-36"
              type="radio"
              name="payment"
              value={option.id}
              required
              aria-invalid={!!paymentError}
              aria-describedby={paymentError ? 'payment-error' : undefined}
            />
            {option.label}
          </label>
        ))}
        {paymentError && (
          <p id="payment-error" className="feedback" role="alert">
            {paymentError}
          </p>
        )}
        <p className="text-sm text-muted">
          Both choices are simulated. No payment details are needed.
        </p>
      </fieldset>
    </>
  );
}
