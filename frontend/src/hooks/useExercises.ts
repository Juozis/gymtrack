import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getExercises } from '@/api/exercises';
import type { MuscleGroup } from '@/api/types';

export const useExercises = (muscleGroup?: MuscleGroup) =>
  useQuery({
    queryKey: ['exercises', { muscleGroup }],
    queryFn: () => getExercises(muscleGroup),
    placeholderData: keepPreviousData,
  });
