import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import { type ReactNode, useEffect, useState } from 'react';
import * as authApi from '@/api/auth';
import {
  refreshAccessToken,
  setAccessToken,
  setSessionExpiredHandler,
} from '@/api/client';
import type { LoginRequest, RegisterRequest, User } from '@/api/types';
import { AuthContext, type AuthStatus } from './AuthContext';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let ignore = false;

    refreshAccessToken()
      .then(authApi.getCurrentUser)
      .then((currentUser) => {
        if (!ignore) setUser(currentUser);
      })
      .catch(() => {
        setAccessToken(null);
      })
      .finally(() => {
        if (!ignore) setIsRestoring(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setUser(null);
      queryClient.clear();
      notifications.show({
        color: 'red',
        title: 'Session expired',
        message: 'Please log in again.',
      });
    });

    return () => setSessionExpiredHandler(null);
  }, [queryClient]);

  const login = async (request: LoginRequest) => {
    const { accessToken } = await authApi.login(request);
    setAccessToken(accessToken);
    setUser(await authApi.getCurrentUser());
  };

  const register = async (request: RegisterRequest) => {
    await authApi.register(request);
    await login({ email: request.email, password: request.password });
  };

  const logout = async () => {
    await authApi.logout().catch(() => {});
    setAccessToken(null);
    setUser(null);
    queryClient.clear();
  };

  const status: AuthStatus = isRestoring
    ? 'loading'
    : user
      ? 'authenticated'
      : 'guest';

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        isAdmin: user?.role === 'Admin',
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
