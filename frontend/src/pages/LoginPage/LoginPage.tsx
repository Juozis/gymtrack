import {
  Alert,
  Anchor,
  Button,
  PasswordInput,
  Stack,
  TextInput,
} from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation } from 'react-router';
import { getApiErrorMessage } from '@/api/errors';
import type { LoginRequest } from '@/api/types';
import { useAuth } from '@/auth/useAuth';
import { AuthCard } from '@/components/AuthCard';
import { ROUTES } from '@/constants/routes';

export const LoginPage = () => {
  const { status, login } = useAuth();
  const location = useLocation();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>({ defaultValues: { email: '', password: '' } });

  if (status === 'authenticated') {
    const from =
      (location.state as { from?: string } | null)?.from ?? ROUTES.home;
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (values: LoginRequest) => {
    setFormError(null);
    try {
      await login(values);
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  };

  return (
    <AuthCard
      title="Log in"
      footer={
        <>
          No account?{' '}
          <Anchor component={Link} to={ROUTES.register}>
            Register
          </Anchor>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack>
          {formError && (
            <Alert color="red" icon={<IconAlertCircle />}>
              {formError}
            </Alert>
          )}

          <TextInput
            label="Email"
            type="email"
            autoComplete="email"
            withAsterisk
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/, message: 'Enter a valid email' },
            })}
          />

          <PasswordInput
            label="Password"
            autoComplete="current-password"
            withAsterisk
            error={errors.password?.message}
            {...register('password', { required: 'Password is required' })}
          />

          <Button type="submit" loading={isSubmitting}>
            Log in
          </Button>
        </Stack>
      </form>
    </AuthCard>
  );
};
