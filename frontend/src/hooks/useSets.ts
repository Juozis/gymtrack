import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createSet, deleteSet, getSets, updateSet } from '@/api/sets';
import type {
  CreateExerciseSetRequest,
  UpdateExerciseSetRequest,
} from '@/api/types';

const setsKey = (workoutId: number, workoutExerciseId: number) =>
  ['workouts', workoutId, 'exercises', workoutExerciseId, 'sets'] as const;

export const useSets = (workoutId: number, workoutExerciseId: number) =>
  useQuery({
    queryKey: setsKey(workoutId, workoutExerciseId),
    queryFn: () => getSets(workoutId, workoutExerciseId),
  });

export const useCreateSet = (workoutId: number, workoutExerciseId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateExerciseSetRequest) =>
      createSet(workoutId, workoutExerciseId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: setsKey(workoutId, workoutExerciseId),
      }),
  });
};

export const useUpdateSet = (workoutId: number, workoutExerciseId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: number;
      request: UpdateExerciseSetRequest;
    }) => updateSet(workoutId, workoutExerciseId, id, request),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: setsKey(workoutId, workoutExerciseId),
      }),
  });
};

export const useDeleteSet = (workoutId: number, workoutExerciseId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteSet(workoutId, workoutExerciseId, id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: setsKey(workoutId, workoutExerciseId),
      }),
  });
};
