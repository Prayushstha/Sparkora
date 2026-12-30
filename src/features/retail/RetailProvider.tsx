import { useState, type ReactNode } from 'react';
import { useBranches } from '../branches/useBranches';
import { createRetailData } from '../../services/retailService';
import { RetailContext } from './useRetail';
export function RetailProvider({ children }: { children: ReactNode }) {
  const { branches } = useBranches();
  const [data, setData] = useState(() => createRetailData(branches));
  return <RetailContext.Provider value={{ data, setData }}>{children}</RetailContext.Provider>;
}
