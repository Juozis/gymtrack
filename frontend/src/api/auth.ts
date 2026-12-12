import { api } from './client';
import type { AccessToken, LoginRequest, RegisterRequest, User } from './types';

export const register = async (request: RegisterRequest) => {
  const { data } = await api.post<User>('/auth/register', request);
  return data;
};

export const login = async (request: LoginRequest) => {
  const { data } = await api.post<AccessToken>('/auth/login', request);
  return data;
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const getCurrentUser = async () => {
  const { data } = await api.get<User>('/auth/me');
  return data;
};
