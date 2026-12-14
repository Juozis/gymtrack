import { ActionIcon, Box, Card, Group, Text, Title } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { WorkoutExercise } from '@/api/types';
import shared from '@/styles/shared.module.css';
import { SetList } from './SetList';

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
      <Box mt="md">
        <SetList workoutExercise={workoutExercise} />
      </Box>
    </Card>
  );
};
