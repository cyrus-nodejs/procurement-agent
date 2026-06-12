'use client';

import {
  createContext,
  useContext,
  useState,
} from 'react';

interface AuthContextType {
  token: string | null;
}

const AuthContext =
  createContext<AuthContextType>({
    token: null,
  });

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    token,
  ] = useState(
    localStorage.getItem(
      'accessToken',
    ),
  );

  return (
    <AuthContext.Provider
      value={{
        token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);