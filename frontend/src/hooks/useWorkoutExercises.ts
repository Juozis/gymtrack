import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getSets } from '@/api/sets';
import type {
  CreateWorkoutExerciseRequest,
  UpdateWorkoutExerciseRequest,
} from '@/api/types';
import {
  createWorkoutExercise,
  deleteWorkoutExercise,
  getWorkoutExercises,
  updateWorkoutExercise,
} from '@/api/workoutExercises';

const exercisesKey = (workoutId: number) =>
  ['workouts', workoutId, 'exercises'] as const;

export const useWorkoutExercises = (workoutId: number) =>
  useQuery({
    queryKey: exercisesKey(workoutId),
    queryFn: () => getWorkoutExercises(workoutId),
    enabled: Number.isInteger(workoutId),
  });

export const useSets = (workoutId: number, workoutExerciseId: number) =>
  useQuery({
    queryKey: [...exercisesKey(workoutId), workoutExerciseId, 'sets'],
    queryFn: () => getSets(workoutId, workoutExerciseId),
  });

export const useCreateWorkoutExercise = (workoutId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateWorkoutExerciseRequest) =>
      createWorkoutExercise(workoutId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: exercisesKey(workoutId) }),
  });
};

export const useUpdateWorkoutExercise = (workoutId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: number;
      request: UpdateWorkoutExerciseRequest;
    }) => updateWorkoutExercise(workoutId, id, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: exercisesKey(workoutId) }),
  });
};

export const useDeleteWorkoutExercise = (workoutId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteWorkoutExercise(workoutId, id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: [...exercisesKey(workoutId), id] });
      return queryClient.invalidateQueries({
        queryKey: exercisesKey(workoutId),
      });
    },
  });
};
