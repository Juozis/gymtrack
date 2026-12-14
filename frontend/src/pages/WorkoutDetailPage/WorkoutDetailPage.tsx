import {
  Anchor,
  Button,
  Group,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconArrowLeft, IconPencil, IconTrash } from '@tabler/icons-react';
import { Link, useNavigate, useParams } from 'react-router';
import { isNotFoundError } from '@/api/errors';
import { DeleteWorkoutModal } from '@/components/DeleteWorkoutModal';
import { QueryError } from '@/components/QueryError';
import { WorkoutFormModal } from '@/components/WorkoutFormModal';
import { ROUTES } from '@/constants/routes';
import { useWorkoutExercises } from '@/hooks/useWorkoutExercises';
import { useWorkout } from '@/hooks/useWorkouts';
import { NotFoundPage } from '@/pages/NotFoundPage';
import shared from '@/styles/shared.module.css';
import { formatDate } from '@/utils/date';
import classes from './WorkoutDetailPage.module.css';
import { WorkoutExerciseCard } from './WorkoutExerciseCard';

export const WorkoutDetailPage = () => {
  const navigate = useNavigate();
  const workoutId = Number(useParams().workoutId);
  const {
    data: workout,
    error,
    isPending,
    isError,
    refetch,
  } = useWorkout(workoutId);
  const exercisesQuery = useWorkoutExercises(workoutId);
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();

  if (!Number.isInteger(workoutId) || isNotFoundError(error)) {
    return <NotFoundPage />;
  }

  const renderExercises = () => {
    if (exercisesQuery.isPending) {
      return <Skeleton height={160} />;
    }

    if (exercisesQuery.isError) {
      return (
        <QueryError
          title="Could not load exercises"
          error={exercisesQuery.error}
          onRetry={() => exercisesQuery.refetch()}
        />
      );
    }

    if (exercisesQuery.data.length === 0) {
      return <Text c="dimmed">No exercises in this workout yet.</Text>;
    }

    return (
      <Stack>
        {exercisesQuery.data.map((workoutExercise) => (
          <WorkoutExerciseCard
            key={workoutExercise.id}
            workoutExercise={workoutExercise}
          />
        ))}
      </Stack>
    );
  };

  const renderWorkout = () => {
    if (isPending) {
      return <Skeleton height={120} />;
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load workout"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    return (
      <>
        <Group justify="space-between" align="flex-start">
          <div>
            <Title order={1}>{workout.title}</Title>
            <Text className={shared.accentLabel}>
              {formatDate(workout.date)} · {workout.durationMinutes} min
            </Text>
          </div>
          <Group gap="xs">
            <Button
              variant="default"
              leftSection={<IconPencil size={18} />}
              onClick={openForm}
            >
              Edit
            </Button>
            <Button
              variant="default"
              leftSection={<IconTrash size={18} />}
              onClick={openDelete}
              className={shared.deleteIcon}
            >
              Delete
            </Button>
          </Group>
        </Group>

        {workout.description && (
          <Text c="dimmed" mt="md">
            {workout.description}
          </Text>
        )}

        <section
          aria-labelledby="workout-exercises-title"
          className={classes.exercises}
        >
          <div className={shared.toolbar}>
            <Title order={2} id="workout-exercises-title">
              Exercises
            </Title>
          </div>
          {renderExercises()}
        </section>

        <WorkoutFormModal
          opened={formOpened}
          onClose={closeForm}
          workout={workout}
        />
        <DeleteWorkoutModal
          opened={deleteOpened}
          onClose={closeDelete}
          onDeleted={() => navigate(ROUTES.workouts)}
          workout={workout}
        />
      </>
    );
  };

  return (
    <>
      <Anchor
        component={Link}
        to={ROUTES.workouts}
        className={classes.backLink}
      >
        <IconArrowLeft size={16} aria-hidden />
        Back to workouts
      </Anchor>
      {renderWorkout()}
    </>
  );
};
