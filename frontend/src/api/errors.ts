import { isAxiosError } from 'axios';
import type { ProblemDetails, ValidationProblemDetails } from './types';

export const getApiErrorMessage = (error: unknown): string => {
  if (!isAxiosError<ProblemDetails>(error)) {
    return 'Something went wrong.';
  }

  if (!error.response) {
    return 'Cannot reach the server. Check your connection.';
  }

  const problem = error.response.data;
  return (
    problem?.detail ||
    problem?.title ||
    `Request failed (${error.response.status}).`
  );
};

export const getValidationErrors = (
  error: unknown,
): Record<string, string[]> | null => {
  if (!isAxiosError<ValidationProblemDetails>(error)) {
    return null;
  }

  return error.response?.data?.errors ?? null;
};

export const isNotFoundError = (error: unknown) =>
  isAxiosError(error) && error.response?.status === 404;
