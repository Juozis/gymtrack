import {
  Anchor,
  Box,
  Button,
  Group,
  Skeleton,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconArrowLeft, IconPencil, IconTrash } from '@tabler/icons-react';
import { Link, useNavigate, useParams } from 'react-router';
import { isNotFoundError } from '@/api/errors';
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal';
import { QueryError } from '@/components/QueryError';
import { WorkoutFormModal } from '@/components/WorkoutFormModal';
import { ROUTES } from '@/constants/routes';
import { useDeleteWorkout, useWorkout } from '@/hooks/useWorkouts';
import { NotFoundPage } from '@/pages/NotFoundPage';
import shared from '@/styles/shared.module.css';
import { formatDate } from '@/utils/date';
import classes from './WorkoutDetailPage.module.css';
import { WorkoutExerciseList } from './WorkoutExerciseList';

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
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();
  const deleteWorkout = useDeleteWorkout();

  if (!Number.isInteger(workoutId) || isNotFoundError(error)) {
    return <NotFoundPage />;
  }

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

        <Box mt="xl">
          <WorkoutExerciseList workoutId={workout.id} />
        </Box>

        <WorkoutFormModal
          opened={formOpened}
          onClose={closeForm}
          workout={workout}
        />
        <ConfirmDeleteModal
          opened={deleteOpened}
          onClose={closeDelete}
          onDeleted={() => navigate(ROUTES.workouts)}
          mutation={deleteWorkout}
          itemId={workout.id}
          title="Delete workout"
          successTitle="Workout deleted"
          successMessage={workout.title}
        >
          Delete <strong>{workout.title}</strong>? Its exercises and sets will
          be deleted too. This cannot be undone.
        </ConfirmDeleteModal>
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
