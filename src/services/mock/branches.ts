import { sampleBranches } from '../../data/branches';
export function getBranches() {
  return sampleBranches.map((branch) => ({ ...branch }));
}
