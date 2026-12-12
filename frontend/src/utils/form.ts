import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { getValidationErrors } from '@/api/errors';

export const setServerErrors = <T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): boolean => {
  const errors = getValidationErrors(error);
  if (!errors) {
    return false;
  }

  let applied = false;
  for (const field of fields) {
    const messages = errors[field];
    if (messages?.length) {
      setError(field, { type: 'server', message: messages[0] });
      applied = true;
    }
  }
  return applied;
};
