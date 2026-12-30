import { formatNpr } from '../products/samples';
import { revenue } from '../../services/retailService';
import type { RetailOrder } from '../../types/retail';

export function SalesChart({ orders, days }: { orders: RetailOrder[]; days: number }) {
  const span = days === 30 ? 5 : 1;
  const series = Array.from({ length: days / span }, (_, index) => {
    const start = 31 - days + index * span;
    const amount = revenue(
      orders.filter((row) => {
        const day = Number(row.date.slice(-2));
        return day >= start && day < start + span;
      }),
    );
    return { label: span === 1 ? String(start) : start + '–' + (start + span - 1), amount };
  });
  const max = Math.max(1, ...series.map((row) => row.amount));
  return (
    <section className="panel">
      <h2>Revenue by date</h2>
      <p className="mt-1 text-xs text-muted">Delivered orders · December 2026 · NPR</p>
      <div className="mt-6 grid gap-3 sm:flex sm:gap-5">
        {series.map(({ label, amount }) => (
          <div
            key={label}
            className="grid grid-cols-[3rem_1fr_4rem] items-center gap-2 text-xs sm:block sm:flex-1 sm:text-center"
            title={formatNpr(amount)}
          >
            <div className="hidden h-40 flex-col justify-end border-b border-control bg-background/50 sm:flex">
              <div
                className="mx-auto w-3/5 rounded-t-control bg-primary"
                style={{ height: (amount / max) * 100 + '%' }}
              />
            </div>
            <p className="sm:mt-2">{label}</p>
            <div className="h-2 bg-background sm:hidden">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: (amount / max) * 100 + '%' }}
              />
            </div>
            <strong className="text-right sm:text-center">{amount.toLocaleString('en-US')}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
