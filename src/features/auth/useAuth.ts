import { createContext, useContext } from 'react';
import type { CustomerAccount } from '../../types/account';

export const AuthContext = createContext<{
  session: CustomerAccount | null;
  signIn: (name?: string, save?: string) => void;
  signOut: () => void;
  updateAccount: (changes: Partial<CustomerAccount>) => void;
} | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('AuthContext is required');
  return auth;
}

export function useAccount() {
  const { session, updateAccount } = useAuth();
  if (!session) throw new Error('Account pages require a demo session');
  return { account: session, updateAccount };
}
