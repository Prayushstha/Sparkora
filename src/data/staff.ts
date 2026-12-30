import type { Employee, Role } from '../types/retail';
export const staff: Employee[] = [
  { id: 'E01', name: 'Mira K.', branch: 'valley', role: 'Manager' },
  { id: 'E02', name: 'Anu S.', branch: 'valley', role: 'Seller' },
  { id: 'E03', name: 'Kiran T.', branch: 'lakeside', role: 'Manager' },
  { id: 'E04', name: 'Asha B.', branch: 'garden', role: 'Stock clerk' },
  { id: 'E05', name: 'Suman R.', branch: 'garden', role: 'Seller' },
];
export const permissions: Record<Role, string> = {
  Manager: 'Products, stock, orders and sales',
  Seller: 'Products and orders',
  'Stock clerk': 'Stock adjustments',
};
