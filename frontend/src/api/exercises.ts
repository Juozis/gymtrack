import { api } from './client';
import type {
  CreateExerciseRequest,
  DateRangeQuery,
  Exercise,
  ExerciseProgress,
  MuscleGroup,
  UpdateExerciseRequest,
} from './types';

export const getExercises = async (muscleGroup?: MuscleGroup) => {
  const { data } = await api.get<Exercise[]>('/exercises', {
    params: { muscleGroup },
  });
  return data;
};

export const getExercise = async (id: number) => {
  const { data } = await api.get<Exercise>(`/exercises/${id}`);
  return data;
};

export const createExercise = async (request: CreateExerciseRequest) => {
  const { data } = await api.post<Exercise>('/exercises', request);
  return data;
};

export const updateExercise = async (
  id: number,
  request: UpdateExerciseRequest,
) => {
  const { data } = await api.put<Exercise>(`/exercises/${id}`, request);
  return data;
};

export const deleteExercise = async (id: number) => {
  await api.delete(`/exercises/${id}`);
};

export const getExerciseProgress = async (
  id: number,
  query: DateRangeQuery = {},
) => {
  const { data } = await api.get<ExerciseProgress>(
    `/exercises/${id}/progress`,
    {
      params: query,
    },
  );
  return data;
};
