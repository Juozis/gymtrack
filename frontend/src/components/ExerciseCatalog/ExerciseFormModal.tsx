import {
  Alert,
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { getApiErrorMessage } from '@/api/errors';
import {
  type CreateExerciseRequest,
  type Exercise,
  MUSCLE_GROUPS,
  type MuscleGroup,
} from '@/api/types';
import { useCreateExercise, useUpdateExercise } from '@/hooks/useExercises';
import { setServerErrors } from '@/utils/form';

interface ExerciseFormModalProps {
  opened: boolean;
  onClose: () => void;
  exercise: Exercise | null;
}

interface ExerciseFormValues {
  name: string;
  muscleGroup: MuscleGroup | null;
  description: string;
}

interface ExerciseFormProps {
  exercise: Exercise | null;
  onDone: () => void;
}

const ExerciseForm = ({ exercise, onDone }: ExerciseFormProps) => {
  const createMutation = useCreateExercise();
  const updateMutation = useUpdateExercise();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ExerciseFormValues>({
    defaultValues: {
      name: exercise?.name ?? '',
      muscleGroup: exercise?.muscleGroup ?? null,
      description: exercise?.description ?? '',
    },
  });

  const onSubmit = async (values: ExerciseFormValues) => {
    setFormError(null);
    const request: CreateExerciseRequest = {
      name: values.name.trim(),
      muscleGroup: values.muscleGroup as MuscleGroup,
      description: values.description.trim() || null,
    };

    try {
      if (exercise) {
        await updateMutation.mutateAsync({ id: exercise.id, request });
      } else {
        await createMutation.mutateAsync(request);
      }
      notifications.show({
        color: 'green',
        title: exercise ? 'Exercise updated' : 'Exercise created',
        message: request.name,
      });
      onDone();
    } catch (error) {
      const handled = setServerErrors(error, setError, [
        'name',
        'muscleGroup',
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
          label="Name"
          withAsterisk
          data-autofocus
          error={errors.name?.message}
          {...register('name', {
            validate: (value) => value.trim() !== '' || 'Name is required',
            maxLength: { value: 100, message: 'At most 100 characters' },
          })}
        />

        <Controller
          name="muscleGroup"
          control={control}
          rules={{ required: 'Muscle group is required' }}
          render={({ field }) => (
            <Select
              label="Muscle group"
              placeholder="Pick one"
              data={[...MUSCLE_GROUPS]}
              withAsterisk
              error={errors.muscleGroup?.message}
              {...field}
            />
          )}
        />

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
            {exercise ? 'Save' : 'Create'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export const ExerciseFormModal = ({
  opened,
  onClose,
  exercise,
}: ExerciseFormModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      closeOnClickOutside={false}
      title={exercise ? 'Edit exercise' : 'New exercise'}
    >
      <ExerciseForm exercise={exercise} onDone={onClose} />
    </Modal>
  );
};
