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
import { MUSCLE_GROUPS, type WorkoutExercise } from '@/api/types';
import { useExercises } from '@/hooks/useExercises';
import {
  useCreateWorkoutExercise,
  useUpdateWorkoutExercise,
} from '@/hooks/useWorkoutExercises';
import { setServerErrors } from '@/utils/form';

interface WorkoutExerciseFormModalProps {
  opened: boolean;
  onClose: () => void;
  workoutId: number;
  workoutExercise: WorkoutExercise | null;
  nextNumber: number;
}

interface WorkoutExerciseFormValues {
  exerciseId: string | null;
  notes: string;
}

interface WorkoutExerciseFormProps {
  workoutId: number;
  workoutExercise: WorkoutExercise | null;
  nextNumber: number;
  onDone: () => void;
}

const WorkoutExerciseForm = ({
  workoutId,
  workoutExercise,
  nextNumber,
  onDone,
}: WorkoutExerciseFormProps) => {
  const { data: exercises = [], isPending: exercisesLoading } = useExercises();
  const createMutation = useCreateWorkoutExercise(workoutId);
  const updateMutation = useUpdateWorkoutExercise(workoutId);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WorkoutExerciseFormValues>({
    defaultValues: {
      exerciseId: null,
      notes: workoutExercise?.notes ?? '',
    },
  });

  const exerciseOptions = MUSCLE_GROUPS.map((group) => ({
    group,
    items: exercises
      .filter((exercise) => exercise.muscleGroup === group)
      .map((exercise) => ({
        value: String(exercise.id),
        label: exercise.name,
      })),
  })).filter((group) => group.items.length > 0);

  const onSubmit = async (values: WorkoutExerciseFormValues) => {
    setFormError(null);
    const notes = values.notes.trim() || null;

    try {
      if (workoutExercise) {
        await updateMutation.mutateAsync({
          id: workoutExercise.id,
          request: { exerciseNumber: workoutExercise.exerciseNumber, notes },
        });
      } else {
        await createMutation.mutateAsync({
          exerciseId: Number(values.exerciseId),
          exerciseNumber: nextNumber,
          notes,
        });
      }
      notifications.show({
        color: 'green',
        title: workoutExercise ? 'Exercise updated' : 'Exercise added',
        message: workoutExercise?.exerciseName ?? 'Now add sets to it.',
      });
      onDone();
    } catch (error) {
      const handled = setServerErrors(error, setError, ['exerciseId', 'notes']);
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

        {workoutExercise ? (
          <TextInput
            label="Exercise"
            value={workoutExercise.exerciseName}
            disabled
          />
        ) : (
          <Controller
            name="exerciseId"
            control={control}
            rules={{ required: 'Exercise is required' }}
            render={({ field }) => (
              <Select
                label="Exercise"
                placeholder={exercisesLoading ? 'Loading…' : 'Search exercises'}
                data={exerciseOptions}
                searchable
                nothingFoundMessage="No exercises found"
                withAsterisk
                data-autofocus
                error={errors.exerciseId?.message}
                {...field}
              />
            )}
          />
        )}

        <Textarea
          label="Notes"
          placeholder="e.g. felt strong"
          autosize
          minRows={2}
          maxRows={6}
          error={errors.notes?.message}
          {...register('notes', {
            maxLength: { value: 500, message: 'At most 500 characters' },
          })}
        />

        <Group justify="flex-end">
          <Button variant="default" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {workoutExercise ? 'Save' : 'Add'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export const WorkoutExerciseFormModal = ({
  opened,
  onClose,
  workoutId,
  workoutExercise,
  nextNumber,
}: WorkoutExerciseFormModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      closeOnClickOutside={false}
      title={workoutExercise ? 'Edit exercise' : 'Add exercise'}
    >
      <WorkoutExerciseForm
        workoutId={workoutId}
        workoutExercise={workoutExercise}
        nextNumber={nextNumber}
        onDone={onClose}
      />
    </Modal>
  );
};
