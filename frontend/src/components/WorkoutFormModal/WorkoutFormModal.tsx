import {
  Alert,
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { getApiErrorMessage } from '@/api/errors';
import type { CreateWorkoutRequest, Workout } from '@/api/types';
import { ROUTES } from '@/constants/routes';
import { useCreateWorkout, useUpdateWorkout } from '@/hooks/useWorkouts';
import { DATE_FORMAT } from '@/utils/date';
import { setServerErrors } from '@/utils/form';

const DEFAULT_DURATION_MINUTES = 60;

interface WorkoutFormModalProps {
  opened: boolean;
  onClose: () => void;
  workout: Workout | null;
}

interface WorkoutFormValues {
  title: string;
  date: string | null;
  durationMinutes: number | string;
  description: string;
}

interface WorkoutFormProps {
  workout: Workout | null;
  onDone: () => void;
}

const WorkoutForm = ({ workout, onDone }: WorkoutFormProps) => {
  const navigate = useNavigate();
  const createMutation = useCreateWorkout();
  const updateMutation = useUpdateWorkout();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WorkoutFormValues>({
    defaultValues: {
      title: workout?.title ?? '',
      date: workout?.date ?? dayjs().format('YYYY-MM-DD'),
      durationMinutes: workout?.durationMinutes ?? DEFAULT_DURATION_MINUTES,
      description: workout?.description ?? '',
    },
  });

  const onSubmit = async (values: WorkoutFormValues) => {
    setFormError(null);
    const request: CreateWorkoutRequest = {
      title: values.title.trim(),
      date: values.date as string,
      durationMinutes: Number(values.durationMinutes),
      description: values.description.trim() || null,
    };

    try {
      if (workout) {
        await updateMutation.mutateAsync({ id: workout.id, request });
        notifications.show({
          color: 'green',
          title: 'Workout updated',
          message: request.title,
        });
        onDone();
      } else {
        const created = await createMutation.mutateAsync(request);
        notifications.show({
          color: 'green',
          title: 'Workout created',
          message: 'Now add exercises to it.',
        });
        onDone();
        navigate(ROUTES.workout(created.id));
      }
    } catch (error) {
      const handled = setServerErrors(error, setError, [
        'title',
        'date',
        'durationMinutes',
        'description',
      ]);
      if (!handled) {
        setFormError(getApiErrorMessage(error));
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack>
        {formError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {formError}
          </Alert>
        )}

        <TextInput
          label="Title"
          placeholder="e.g. Legs & Core"
          withAsterisk
          data-autofocus
          error={errors.title?.message}
          {...register('title', {
            validate: (value) => value.trim() !== '' || 'Title is required',
            maxLength: { value: 100, message: 'At most 100 characters' },
          })}
        />

        <Group grow align="flex-start">
          <Controller
            name="date"
            control={control}
            rules={{ required: 'Date is required' }}
            render={({ field }) => (
              <DatePickerInput
                label="Date"
                valueFormat={DATE_FORMAT}
                withAsterisk
                error={errors.date?.message}
                {...field}
              />
            )}
          />

          <Controller
            name="durationMinutes"
            control={control}
            rules={{
              required: 'Duration is required',
              min: { value: 1, message: 'At least 1 minute' },
              max: { value: 600, message: 'At most 600 minutes' },
            }}
            render={({ field }) => (
              <NumberInput
                label="Duration (min)"
                inputWrapperOrder={['label', 'input', 'error', 'description']}
                description={
                  workout ? undefined : 'You can change it after the workout'
                }
                min={1}
                max={600}
                allowDecimal={false}
                allowNegative={false}
                withAsterisk
                error={errors.durationMinutes?.message}
                {...field}
              />
            )}
          />
        </Group>

        <Textarea
          label="Description"
          autosize
          minRows={3}
          maxRows={8}
          error={errors.description?.message}
          {...register('description', {
            maxLength: { value: 1000, message: 'At most 1000 characters' },
          })}
        />

        <Group justify="flex-end">
          <Button variant="default" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {workout ? 'Save' : 'Create'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export const WorkoutFormModal = ({
  opened,
  onClose,
  workout,
}: WorkoutFormModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      closeOnClickOutside={false}
      title={workout ? 'Edit workout' : 'New workout'}
    >
      <WorkoutForm workout={workout} onDone={onClose} />
    </Modal>
  );
};
