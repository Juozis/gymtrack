import { Box, Card, Skeleton, Table, Text, Title } from '@mantine/core';
import type { WorkoutExercise } from '@/api/types';
import { QueryError } from '@/components/QueryError';
import { useSets } from '@/hooks/useWorkoutExercises';
import shared from '@/styles/shared.module.css';

interface WorkoutExerciseCardProps {
  workoutExercise: WorkoutExercise;
}

export const WorkoutExerciseCard = ({
  workoutExercise,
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
      <Title order={3} className={shared.cardTitle}>
        {workoutExercise.exerciseNumber}. {workoutExercise.exerciseName}
      </Title>
      {workoutExercise.notes && (
        <Text size="sm" c="dimmed" mt={4}>
          {workoutExercise.notes}
        </Text>
      )}
      <Box mt="md">{renderSets()}</Box>
    </Card>
  );
};
