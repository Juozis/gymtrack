import {
  Button,
  Select,
  SimpleGrid,
  Skeleton,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { type Exercise, MUSCLE_GROUPS, type MuscleGroup } from '@/api/types';
import { useAuth } from '@/auth/useAuth';
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal';
import { QueryError } from '@/components/QueryError';
import { useDeleteExercise, useExercises } from '@/hooks/useExercises';
import { useUpdateSearchParams } from '@/hooks/useUpdateSearchParams';
import shared from '@/styles/shared.module.css';
import { ExerciseCard } from './ExerciseCard';
import { ExerciseFormModal } from './ExerciseFormModal';

const GRID_COLUMNS = { base: 1, xs: 2, md: 3, lg: 4 };

const parseMuscleGroup = (value: string | null): MuscleGroup | undefined =>
  MUSCLE_GROUPS.find((group) => group === value);

export const ExerciseCatalog = () => {
  const { isAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const updateParams = useUpdateSearchParams();
  const muscleGroup = parseMuscleGroup(searchParams.get('muscleGroup'));
  const {
    data: exercises,
    error,
    isPending,
    isError,
    isPlaceholderData,
    refetch,
  } = useExercises(muscleGroup);
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();
  const [deletingExercise, setDeletingExercise] = useState<Exercise | null>(
    null,
  );
  const deleteExercise = useDeleteExercise();

  const handleCreate = () => {
    setEditingExercise(null);
    openForm();
  };

  const handleEdit = (exercise: Exercise) => {
    setEditingExercise(exercise);
    openForm();
  };

  const handleDelete = (exercise: Exercise) => {
    setDeletingExercise(exercise);
    openDelete();
  };

  const renderContent = () => {
    if (isPending) {
      return (
        <SimpleGrid cols={GRID_COLUMNS}>
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} height={140} />
          ))}
        </SimpleGrid>
      );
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

    if (exercises.length === 0) {
      return <Text c="dimmed">No exercises in this muscle group yet.</Text>;
    }

    return (
      <SimpleGrid
        cols={GRID_COLUMNS}
        className={`${shared.stale} ${shared.fadeInList}`}
        data-stale={isPlaceholderData || undefined}
      >
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onEdit={isAdmin ? handleEdit : undefined}
            onDelete={isAdmin ? handleDelete : undefined}
          />
        ))}
      </SimpleGrid>
    );
  };

  return (
    <section aria-labelledby="exercises-title">
      <div className={shared.toolbar}>
        <Title order={2} id="exercises-title">
          Exercises
        </Title>
        <div className={shared.filters}>
          <Select
            label="Muscle group"
            placeholder="All"
            data={[...MUSCLE_GROUPS]}
            value={muscleGroup ?? null}
            onChange={(value) => updateParams({ muscleGroup: value })}
            clearable
            w={160}
          />
          {isAdmin && (
            <Button leftSection={<IconPlus size={18} />} onClick={handleCreate}>
              New exercise
            </Button>
          )}
        </div>
      </div>

      {renderContent()}

      {isAdmin && (
        <>
          <ExerciseFormModal
            opened={formOpened}
            onClose={closeForm}
            exercise={editingExercise}
          />
          <ConfirmDeleteModal
            opened={deleteOpened}
            onClose={closeDelete}
            mutation={deleteExercise}
            itemId={deletingExercise?.id}
            title="Delete exercise"
            successTitle="Exercise deleted"
            successMessage={deletingExercise?.name ?? ''}
          >
            Delete <strong>{deletingExercise?.name}</strong>? This cannot be
            undone.
          </ConfirmDeleteModal>
        </>
      )}
    </section>
  );
};
