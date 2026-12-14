import { ActionIcon, Card, Group, Text, Title } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { Exercise } from '@/api/types';
import shared from '@/styles/shared.module.css';
import classes from './ExerciseCard.module.css';

interface ExerciseCardProps {
  exercise: Exercise;
  onEdit?: (exercise: Exercise) => void;
  onDelete?: (exercise: Exercise) => void;
}

export const ExerciseCard = ({
  exercise,
  onEdit,
  onDelete,
}: ExerciseCardProps) => {
  return (
    <Card component="article" withBorder padding="lg" className={classes.card}>
      <Title order={3} className={shared.cardTitle}>
        {exercise.name}
      </Title>
      <Text className={shared.accentLabel}>{exercise.muscleGroup}</Text>
      {exercise.description && (
        <Text size="sm" c="dimmed" mt="xs">
          {exercise.description}
        </Text>
      )}

      {(onEdit || onDelete) && (
        <Group justify="center" gap="xs" className={classes.actions}>
          {onEdit && (
            <ActionIcon
              variant="default"
              size="lg"
              aria-label={`Edit ${exercise.name}`}
              onClick={() => onEdit(exercise)}
            >
              <IconPencil size={18} aria-hidden />
            </ActionIcon>
          )}
          {onDelete && (
            <ActionIcon
              variant="default"
              size="lg"
              aria-label={`Delete ${exercise.name}`}
              onClick={() => onDelete(exercise)}
              className={shared.deleteIcon}
            >
              <IconTrash size={18} aria-hidden />
            </ActionIcon>
          )}
        </Group>
      )}
    </Card>
  );
};
