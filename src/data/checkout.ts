// Demonstration options only. No delivery terms or payment providers are confirmed.
export const deliveries = [
  { id: 'standard', label: 'Standard delivery', fee: 100 },
  { id: 'express', label: 'Express delivery', fee: 200 },
] as const;

export const payments = [
  { id: 'cash', label: 'Cash on delivery' },
  { id: 'digital', label: 'Digital payment' },
] as const;
