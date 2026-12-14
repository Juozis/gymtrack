import {
  Alert,
  Anchor,
  Button,
  PasswordInput,
  Stack,
  TextInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate } from 'react-router';
import { getApiErrorMessage } from '@/api/errors';
import { useAuth } from '@/auth/useAuth';
import { AuthCard } from '@/components/AuthCard';
import { ROUTES } from '@/constants/routes';
import { setServerErrors } from '@/utils/form';

interface RegisterFormValues {
  email: string;
  displayName: string;
  password: string;
  confirmPassword: string;
}

export const RegisterPage = () => {
  const { status, register: registerAccount } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      email: '',
      displayName: '',
      password: '',
      confirmPassword: '',
    },
  });

  if (status === 'authenticated') {
    return <Navigate to={ROUTES.home} replace />;
  }

  const onSubmit = async (values: RegisterFormValues) => {
    setFormError(null);
    try {
      await registerAccount({
        email: values.email,
        displayName: values.displayName,
        password: values.password,
      });
      notifications.show({
        color: 'green',
        title: 'Account created',
        message: `Welcome, ${values.displayName}!`,
      });
    } catch (error) {
      const handled = setServerErrors(error, setError, [
        'email',
        'displayName',
        'password',
      ]);
      if (!handled) {
        setFormError(getApiErrorMessage(error));
      }
    }
  };

  return (
    <AuthCard
      title="Create account"
      footer={
        <>
          Already have an account?{' '}
          <Anchor component={Link} to={ROUTES.login}>
            Log in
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
            label="Display name"
            autoComplete="nickname"
            withAsterisk
            error={errors.displayName?.message}
            {...register('displayName', {
              required: 'Display name is required',
              maxLength: { value: 50, message: 'At most 50 characters' },
            })}
          />

          <TextInput
            label="Email"
            type="email"
            autoComplete="email"
            withAsterisk
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              maxLength: { value: 254, message: 'Email is too long' },
              pattern: { value: /^\S+@\S+$/, message: 'Enter a valid email' },
            })}
          />

          <PasswordInput
            label="Password"
            description="At least 8 characters"
            autoComplete="new-password"
            withAsterisk
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'At least 8 characters' },
              maxLength: { value: 128, message: 'At most 128 characters' },
            })}
          />

          <PasswordInput
            label="Confirm password"
            autoComplete="new-password"
            withAsterisk
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Confirm your password',
              validate: (value, formValues) =>
                value === formValues.password || 'Passwords do not match',
            })}
          />

          <Button type="submit" loading={isSubmitting}>
            Create account
          </Button>
        </Stack>
      </form>
    </AuthCard>
  );
};
