import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getWorkouts } from '@/api/workouts';
import type { WorkoutQuery } from '@/api/types';

export const useWorkouts = (query: WorkoutQuery) =>
  useQuery({
    queryKey: ['workouts', query],
    queryFn: () => getWorkouts(query),
    placeholderData: keepPreviousData,
  });
