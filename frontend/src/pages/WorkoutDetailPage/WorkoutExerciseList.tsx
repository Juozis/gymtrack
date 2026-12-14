import { Button, Skeleton, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import type { WorkoutExercise } from '@/api/types';
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal';
import { QueryError } from '@/components/QueryError';
import {
  useDeleteWorkoutExercise,
  useWorkoutExercises,
} from '@/hooks/useWorkoutExercises';
import shared from '@/styles/shared.module.css';
import { WorkoutExerciseCard } from './WorkoutExerciseCard';
import { WorkoutExerciseFormModal } from './WorkoutExerciseFormModal';

interface WorkoutExerciseListProps {
  workoutId: number;
}

export const WorkoutExerciseList = ({
  workoutId,
}: WorkoutExerciseListProps) => {
  const {
    data: workoutExercises,
    error,
    isPending,
    isError,
    refetch,
  } = useWorkoutExercises(workoutId);
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [editing, setEditing] = useState<WorkoutExercise | null>(null);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();
  const [deleting, setDeleting] = useState<WorkoutExercise | null>(null);
  const deleteWorkoutExercise = useDeleteWorkoutExercise(workoutId);

  const nextNumber =
    Math.max(0, ...(workoutExercises ?? []).map((we) => we.exerciseNumber)) + 1;

  const handleAdd = () => {
    setEditing(null);
    openForm();
  };

  const handleEdit = (workoutExercise: WorkoutExercise) => {
    setEditing(workoutExercise);
    openForm();
  };

  const handleDelete = (workoutExercise: WorkoutExercise) => {
    setDeleting(workoutExercise);
    openDelete();
  };

  const renderContent = () => {
    if (isPending) {
      return <Skeleton height={160} />;
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load exercises"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    if (workoutExercises.length === 0) {
      return <Text c="dimmed">No exercises in this workout yet.</Text>;
    }

    return (
      <Stack className={shared.fadeInList}>
        {workoutExercises.map((workoutExercise, index) => (
          <WorkoutExerciseCard
            key={workoutExercise.id}
            workoutExercise={workoutExercise}
            position={index + 1}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </Stack>
    );
  };

  return (
    <section aria-labelledby="workout-exercises-title">
      <div className={shared.toolbar}>
        <Title order={2} id="workout-exercises-title">
          Exercises
        </Title>
        <Button leftSection={<IconPlus size={18} />} onClick={handleAdd}>
          Add exercise
        </Button>
      </div>

      {renderContent()}

      <WorkoutExerciseFormModal
        opened={formOpened}
        onClose={closeForm}
        workoutId={workoutId}
        workoutExercise={editing}
        nextNumber={nextNumber}
      />
      <ConfirmDeleteModal
        opened={deleteOpened}
        onClose={closeDelete}
        mutation={deleteWorkoutExercise}
        itemId={deleting?.id}
        title="Remove exercise"
        confirmLabel="Remove"
        successTitle="Exercise removed"
        successMessage={deleting?.exerciseName ?? ''}
      >
        Remove <strong>{deleting?.exerciseName}</strong> from this workout? Its
        sets will be deleted too.
      </ConfirmDeleteModal>
    </section>
  );
};
