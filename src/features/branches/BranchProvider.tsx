import { useState, type ReactNode } from 'react';
import { getBranches } from '../../services/branchService';
import { BranchContext } from './useBranches';

export function BranchProvider({ children }: { children: ReactNode }) {
  const [branches, setBranches] = useState(getBranches);
  return (
    <BranchContext.Provider
      value={{
        branches,
        saveBranch: (branch) =>
          setBranches((current) =>
            current.some((row) => row.id === branch.id)
              ? current.map((row) => (row.id === branch.id ? branch : row))
              : [...current, branch],
          ),
      }}
    >
      {children}
    </BranchContext.Provider>
  );
}
