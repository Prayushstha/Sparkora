import { createContext, useContext, type Dispatch, type SetStateAction } from 'react';
import { useOutletContext } from 'react-router';
import { useBranches } from '../branches/useBranches';
import { emptyStock, stockKey } from '../../services/retailService';
import type { RetailData } from '../../types/retail';

export const RetailContext = createContext<{
  data: RetailData;
  setData: Dispatch<SetStateAction<RetailData>>;
} | null>(null);
export function useRetail() {
  const value = useContext(RetailContext);
  if (!value) throw new Error('Retail provider required');
  const { admin, branchId } = useOutletContext<{ admin: boolean; branchId: string }>();
  const { branches } = useBranches();
  const { data } = value;
  const scope = branches.filter((row) => !branchId || row.id === branchId);
  const orders = data.orders.filter((row) => !branchId || row.branch === branchId);
  const inventory = scope.flatMap((branch) =>
    data.products.map((product) => {
      const key = stockKey(branch.id, product.slug);
      return { key, branch, product, stock: data.stock[key] ?? emptyStock };
    }),
  );
  return {
    ...value,
    admin,
    branchId,
    branches,
    scope,
    inventory,
    orders,
    base: admin ? '/admin' : '/seller',
  };
}
