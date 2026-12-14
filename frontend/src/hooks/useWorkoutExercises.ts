import { useQuery } from '@tanstack/react-query';
import { getSets } from '@/api/sets';
import { getWorkoutExercises } from '@/api/workoutExercises';

export const useWorkoutExercises = (workoutId: number) =>
  useQuery({
    queryKey: ['workouts', workoutId, 'exercises'],
    queryFn: () => getWorkoutExercises(workoutId),
    enabled: Number.isInteger(workoutId),
  });

export const useSets = (workoutId: number, workoutExerciseId: number) =>
  useQuery({
    queryKey: ['workouts', workoutId, 'exercises', workoutExerciseId, 'sets'],
    queryFn: () => getSets(workoutId, workoutExerciseId),
  });
