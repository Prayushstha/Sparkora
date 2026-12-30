import { createContext, useContext } from 'react';

export interface DemoSession {
  displayName: string;
}

export const AuthContext = createContext<{
  session: DemoSession | null;
  signIn: (name?: string) => void;
  signOut: () => void;
} | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('AuthContext is required');
  return auth;
}
