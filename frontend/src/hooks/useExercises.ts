import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createExercise,
  deleteExercise,
  getExercises,
  updateExercise,
} from '@/api/exercises';
import type { MuscleGroup, UpdateExerciseRequest } from '@/api/types';

export const useExercises = (muscleGroup?: MuscleGroup) =>
  useQuery({
    queryKey: ['exercises', { muscleGroup }],
    queryFn: () => getExercises(muscleGroup),
    placeholderData: keepPreviousData,
  });

export const useCreateExercise = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExercise,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exercises'] }),
  });
};

export const useUpdateExercise = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: number;
      request: UpdateExerciseRequest;
    }) => updateExercise(id, request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exercises'] }),
  });
};

export const useDeleteExercise = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteExercise,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exercises'] }),
  });
};
