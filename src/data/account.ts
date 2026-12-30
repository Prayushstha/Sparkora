import type { AccountOrder } from '../types/account';
import { deliveries, payments } from './checkout';

export const sampleOrders: AccountOrder[] = [
  {
    reference: 'SPK-DEMO102',
    placedAt: '2026-12-24T09:30:00Z',
    stage: 'Shipped',
    status: 'Simulated',
    delivery: deliveries[0],
    payment: payments[0],
    items: [
      { slug: 'waadi-keratin-shampoo', size: '500 ml', quantity: 1, unitPrice: 1350 },
      { slug: 'waadi-keratin-hair-mask', size: '500 ml', quantity: 1, unitPrice: 1550 },
    ],
  },
  {
    reference: 'SPK-DEMO101',
    placedAt: '2026-12-12T09:30:00Z',
    stage: 'Delivered',
    status: 'Simulated',
    delivery: deliveries[1],
    payment: payments[1],
    items: [{ slug: 'camellia-dew', size: '30 ml', quantity: 1, unitPrice: 1850 }],
  },
];
