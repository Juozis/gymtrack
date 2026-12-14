import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createExercise,
  deleteExercise,
  getExerciseProgress,
  getExercises,
  updateExercise,
} from '@/api/exercises';
import {
  type DateRangeQuery,
  MUSCLE_GROUPS,
  type MuscleGroup,
  type UpdateExerciseRequest,
} from '@/api/types';

export const useExercises = (muscleGroup?: MuscleGroup) =>
  useQuery({
    queryKey: ['exercises', { muscleGroup }],
    queryFn: () => getExercises(muscleGroup),
    placeholderData: keepPreviousData,
  });

export const useExerciseOptions = () => {
  const { data: exercises = [], isPending } = useExercises();

  const options = MUSCLE_GROUPS.map((group) => ({
    group,
    items: exercises
      .filter((exercise) => exercise.muscleGroup === group)
      .map((exercise) => ({
        value: String(exercise.id),
        label: exercise.name,
      })),
  })).filter((group) => group.items.length > 0);

  return { options, isPending };
};

export const useExerciseProgress = (
  exerciseId: number | undefined,
  query: DateRangeQuery,
) =>
  useQuery({
    queryKey: ['exercises', exerciseId, 'progress', query],
    queryFn: () => getExerciseProgress(exerciseId as number, query),
    enabled: exerciseId !== undefined,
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
