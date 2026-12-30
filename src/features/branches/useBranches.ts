import { createContext, useContext } from 'react';
import type { Branch } from '../../types/branch';

export const BranchContext = createContext<{
  branches: Branch[];
  saveBranch: (branch: Branch) => void;
} | null>(null);
export function useBranches() {
  const value = useContext(BranchContext);
  if (!value) throw new Error('Branch provider required');
  return value;
}
