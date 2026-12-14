import { ActionIcon, Anchor, Card, Group, Text, Title } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { Link } from 'react-router';
import type { Workout } from '@/api/types';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/date';
import shared from '@/styles/shared.module.css';
import classes from './WorkoutCard.module.css';

interface WorkoutCardProps {
  workout: Workout;
  onEdit: (workout: Workout) => void;
  onDelete: (workout: Workout) => void;
}

export const WorkoutCard = ({
  workout,
  onEdit,
  onDelete,
}: WorkoutCardProps) => {
  return (
    <Card component="article" withBorder padding="lg" className={classes.card}>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Title order={3} className={shared.cardTitle}>
            <Anchor
              component={Link}
              to={ROUTES.workout(workout.id)}
              inherit
              className={classes.link}
            >
              {workout.title}
            </Anchor>
          </Title>
          <Text className={shared.accentLabel}>
            {formatDate(workout.date)} · {workout.durationMinutes} min
          </Text>
        </div>

        <Group gap="xs" wrap="nowrap" className={classes.actions}>
          <ActionIcon
            variant="default"
            size="lg"
            aria-label={`Edit ${workout.title}`}
            onClick={() => onEdit(workout)}
          >
            <IconPencil size={18} aria-hidden />
          </ActionIcon>
          <ActionIcon
            variant="default"
            size="lg"
            aria-label={`Delete ${workout.title}`}
            onClick={() => onDelete(workout)}
            className={shared.deleteIcon}
          >
            <IconTrash size={18} aria-hidden />
          </ActionIcon>
        </Group>
      </Group>

      {workout.description && (
        <Text c="dimmed" mt="sm">
          {workout.description}
        </Text>
      )}
    </Card>
  );
};
