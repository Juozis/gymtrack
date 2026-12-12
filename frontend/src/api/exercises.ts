import { api } from './client';
import type {
  CreateExerciseRequest,
  DateRangeQuery,
  Exercise,
  ExerciseProgress,
  MuscleGroup,
  UpdateExerciseRequest,
} from './types';

export async function getExercises(muscleGroup?: MuscleGroup) {
  const { data } = await api.get<Exercise[]>('/exercises', {
    params: { muscleGroup },
  });
  return data;
}

export async function getExercise(id: number) {
  const { data } = await api.get<Exercise>(`/exercises/${id}`);
  return data;
}

export async function createExercise(request: CreateExerciseRequest) {
  const { data } = await api.post<Exercise>('/exercises', request);
  return data;
}

export async function updateExercise(
  id: number,
  request: UpdateExerciseRequest,
) {
  const { data } = await api.put<Exercise>(`/exercises/${id}`, request);
  return data;
}

export async function deleteExercise(id: number) {
  await api.delete(`/exercises/${id}`);
}

export async function getExerciseProgress(
  id: number,
  query: DateRangeQuery = {},
) {
  const { data } = await api.get<ExerciseProgress>(
    `/exercises/${id}/progress`,
    {
      params: query,
    },
  );
  return data;
}
