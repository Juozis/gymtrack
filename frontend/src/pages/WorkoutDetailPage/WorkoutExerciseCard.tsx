import {
  ActionIcon,
  Box,
  Card,
  Group,
  Skeleton,
  Table,
  Text,
  Title,
} from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { WorkoutExercise } from '@/api/types';
import { QueryError } from '@/components/QueryError';
import { useSets } from '@/hooks/useWorkoutExercises';
import shared from '@/styles/shared.module.css';

interface WorkoutExerciseCardProps {
  workoutExercise: WorkoutExercise;
  position: number;
  onEdit: (workoutExercise: WorkoutExercise) => void;
  onDelete: (workoutExercise: WorkoutExercise) => void;
}

export const WorkoutExerciseCard = ({
  workoutExercise,
  position,
  onEdit,
  onDelete,
}: WorkoutExerciseCardProps) => {
  const {
    data: sets,
    error,
    isPending,
    isError,
    refetch,
  } = useSets(workoutExercise.workoutId, workoutExercise.id);

  const renderSets = () => {
    if (isPending) {
      return <Skeleton height={80} />;
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load sets"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    if (sets.length === 0) {
      return (
        <Text size="sm" c="dimmed">
          No sets yet.
        </Text>
      );
    }

    return (
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Set</Table.Th>
            <Table.Th>Weight</Table.Th>
            <Table.Th>Reps</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {sets.map((set) => (
            <Table.Tr key={set.id}>
              <Table.Td>{set.setNumber}</Table.Td>
              <Table.Td>{set.weightKg} kg</Table.Td>
              <Table.Td>{set.reps}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    );
  };

  return (
    <Card component="article" withBorder padding="lg">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Title order={3} className={shared.cardTitle}>
            {position}. {workoutExercise.exerciseName}
          </Title>
          {workoutExercise.notes && (
            <Text size="sm" c="dimmed" mt={4}>
              {workoutExercise.notes}
            </Text>
          )}
        </div>
        <Group gap="xs" wrap="nowrap">
          <ActionIcon
            variant="default"
            size="lg"
            aria-label={`Edit ${workoutExercise.exerciseName}`}
            onClick={() => onEdit(workoutExercise)}
          >
            <IconPencil size={18} aria-hidden />
          </ActionIcon>
          <ActionIcon
            variant="default"
            size="lg"
            aria-label={`Remove ${workoutExercise.exerciseName}`}
            onClick={() => onDelete(workoutExercise)}
            className={shared.deleteIcon}
          >
            <IconTrash size={18} aria-hidden />
          </ActionIcon>
        </Group>
      </Group>
      <Box mt="md">{renderSets()}</Box>
    </Card>
  );
};
