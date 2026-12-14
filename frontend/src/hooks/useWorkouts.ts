import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createWorkout,
  deleteWorkout,
  getWorkout,
  getWorkouts,
  updateWorkout,
} from '@/api/workouts';
import type { UpdateWorkoutRequest, WorkoutQuery } from '@/api/types';

export const useWorkouts = (query: WorkoutQuery) =>
  useQuery({
    queryKey: ['workouts', query],
    queryFn: () => getWorkouts(query),
    placeholderData: keepPreviousData,
  });

export const useWorkout = (id: number) =>
  useQuery({
    queryKey: ['workouts', id],
    queryFn: () => getWorkout(id),
    enabled: Number.isInteger(id),
  });

export const useCreateWorkout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createWorkout,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workouts'] }),
  });
};

export const useUpdateWorkout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: number;
      request: UpdateWorkoutRequest;
    }) => updateWorkout(id, request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workouts'] }),
  });
};

export const useDeleteWorkout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWorkout,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: ['workouts', id] });
      return queryClient.invalidateQueries({ queryKey: ['workouts'] });
    },
  });
};
