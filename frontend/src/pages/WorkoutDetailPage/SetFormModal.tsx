import { Alert, Button, Group, Modal, NumberInput, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { getApiErrorMessage } from '@/api/errors';
import type { CreateExerciseSetRequest, ExerciseSet } from '@/api/types';
import { useCreateSet, useUpdateSet } from '@/hooks/useSets';
import { setServerErrors } from '@/utils/form';

interface SetFormModalProps {
  opened: boolean;
  onClose: () => void;
  workoutId: number;
  workoutExerciseId: number;
  exerciseName: string;
  set: ExerciseSet | null;
  position: number;
  previousSet: ExerciseSet | null;
  nextNumber: number;
}

interface SetFormValues {
  weightKg: number | string;
  reps: number | string;
}

interface SetFormProps {
  workoutId: number;
  workoutExerciseId: number;
  set: ExerciseSet | null;
  previousSet: ExerciseSet | null;
  nextNumber: number;
  onDone: () => void;
}

const SetForm = ({
  workoutId,
  workoutExerciseId,
  set,
  previousSet,
  nextNumber,
  onDone,
}: SetFormProps) => {
  const createMutation = useCreateSet(workoutId, workoutExerciseId);
  const updateMutation = useUpdateSet(workoutId, workoutExerciseId);
  const [formError, setFormError] = useState<string | null>(null);
  const prefill = set ?? previousSet;
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SetFormValues>({
    defaultValues: {
      weightKg: prefill?.weightKg ?? '',
      reps: prefill?.reps ?? '',
    },
  });

  const onSubmit = async (values: SetFormValues) => {
    setFormError(null);
    const request: CreateExerciseSetRequest = {
      setNumber: set?.setNumber ?? nextNumber,
      weightKg: Number(values.weightKg),
      reps: Number(values.reps),
    };

    try {
      if (set) {
        await updateMutation.mutateAsync({ id: set.id, request });
      } else {
        await createMutation.mutateAsync(request);
      }
      notifications.show({
        color: 'green',
        title: set ? 'Set updated' : 'Set added',
        message: `${request.weightKg} kg × ${request.reps}`,
      });
      onDone();
    } catch (error) {
      const handled = setServerErrors(error, setError, ['weightKg', 'reps']);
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

        <Group grow align="flex-start">
          <Controller
            name="weightKg"
            control={control}
            rules={{
              required: 'Weight is required',
              min: { value: 0, message: 'At least 0 kg' },
              max: { value: 1000, message: 'At most 1000 kg' },
            }}
            render={({ field }) => (
              <NumberInput
                label="Weight (kg)"
                min={0}
                max={1000}
                step={2.5}
                decimalScale={2}
                allowNegative={false}
                withAsterisk
                data-autofocus
                error={errors.weightKg?.message}
                {...field}
              />
            )}
          />

          <Controller
            name="reps"
            control={control}
            rules={{
              required: 'Reps are required',
              min: { value: 1, message: 'At least 1' },
              max: { value: 100, message: 'At most 100' },
            }}
            render={({ field }) => (
              <NumberInput
                label="Reps"
                min={1}
                max={100}
                allowDecimal={false}
                allowNegative={false}
                withAsterisk
                error={errors.reps?.message}
                {...field}
              />
            )}
          />
        </Group>

        <Group justify="flex-end">
          <Button variant="default" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {set ? 'Save' : 'Add'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export const SetFormModal = ({
  opened,
  onClose,
  workoutId,
  workoutExerciseId,
  exerciseName,
  set,
  position,
  previousSet,
  nextNumber,
}: SetFormModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      closeOnClickOutside={false}
      title={`${set ? 'Edit' : 'Add'} set ${position} · ${exerciseName}`}
    >
      <SetForm
        workoutId={workoutId}
        workoutExerciseId={workoutExerciseId}
        set={set}
        previousSet={previousSet}
        nextNumber={nextNumber}
        onDone={onClose}
      />
    </Modal>
  );
};
