import {
  Alert,
  Button,
  Group,
  Select,
  SimpleGrid,
  Skeleton,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconAlertCircle, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { getApiErrorMessage } from '@/api/errors';
import { type Exercise, MUSCLE_GROUPS, type MuscleGroup } from '@/api/types';
import { useAuth } from '@/auth/useAuth';
import { useExercises } from '@/hooks/useExercises';
import { DeleteExerciseModal } from './DeleteExerciseModal';
import { ExerciseCard } from './ExerciseCard';
import { ExerciseFormModal } from './ExerciseFormModal';
import classes from './ExerciseCatalog.module.css';

const GRID_COLUMNS = { base: 1, xs: 2, md: 3, lg: 4 };

const parseMuscleGroup = (value: string | null): MuscleGroup | undefined =>
  MUSCLE_GROUPS.find((group) => group === value);

export const ExerciseCatalog = () => {
  const { isAdmin } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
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

  const handleMuscleGroupChange = (value: string | null) => {
    setSearchParams(value ? { muscleGroup: value } : {}, { replace: true });
  };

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
        <Alert
          color="red"
          icon={<IconAlertCircle />}
          title="Could not load exercises"
        >
          <Text size="sm" mb="sm">
            {getApiErrorMessage(error)}
          </Text>
          <Button size="xs" color="red" onClick={() => refetch()}>
            Try again
          </Button>
        </Alert>
      );
    }

    if (exercises.length === 0) {
      return <Text c="dimmed">No exercises in this muscle group yet.</Text>;
    }

    return (
      <SimpleGrid
        cols={GRID_COLUMNS}
        className={classes.grid}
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
      <div className={classes.header}>
        <Title order={2} id="exercises-title">
          Exercises
        </Title>
        <Group gap="md">
          <Select
            label="Muscle group"
            placeholder="All"
            data={[...MUSCLE_GROUPS]}
            value={muscleGroup ?? null}
            onChange={handleMuscleGroupChange}
            clearable
            classNames={{
              root: classes.filter,
              label: classes.filterLabel,
              wrapper: classes.filterInput,
            }}
          />
          {isAdmin && (
            <Button leftSection={<IconPlus size={18} />} onClick={handleCreate}>
              New exercise
            </Button>
          )}
        </Group>
      </div>

      {renderContent()}

      {isAdmin && (
        <>
          <ExerciseFormModal
            opened={formOpened}
            onClose={closeForm}
            exercise={editingExercise}
          />
          <DeleteExerciseModal
            opened={deleteOpened}
            onClose={closeDelete}
            exercise={deletingExercise}
          />
        </>
      )}
    </section>
  );
};
