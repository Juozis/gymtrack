import { api } from './client';
import type { AccessToken, LoginRequest, RegisterRequest, User } from './types';

export async function register(request: RegisterRequest) {
  const { data } = await api.post<User>('/auth/register', request);
  return data;
}

export async function login(request: LoginRequest) {
  const { data } = await api.post<AccessToken>('/auth/login', request);
  return data;
}

export async function logout() {
  await api.post('/auth/logout');
}

export async function getCurrentUser() {
  const { data } = await api.get<User>('/auth/me');
  return data;
}
