import { Card, Text, Title } from '@mantine/core';
import type { Exercise } from '@/api/types';
import classes from './ExerciseCard.module.css';

interface ExerciseCardProps {
  exercise: Exercise;
}

export const ExerciseCard = ({ exercise }: ExerciseCardProps) => {
  return (
    <Card component="article" withBorder padding="lg" className={classes.card}>
      <Title order={3} className={classes.name}>
        {exercise.name}
      </Title>
      <Text className={classes.group}>{exercise.muscleGroup}</Text>
      {exercise.description && (
        <Text size="sm" c="dimmed" mt="xs">
          {exercise.description}
        </Text>
      )}
    </Card>
  );
};
