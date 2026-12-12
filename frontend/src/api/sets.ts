import { api } from './client';
import type {
  CreateExerciseSetRequest,
  ExerciseSet,
  UpdateExerciseSetRequest,
} from './types';

const basePath = (workoutId: number, workoutExerciseId: number) =>
  `/workouts/${workoutId}/exercises/${workoutExerciseId}/sets`;

export const getSets = async (workoutId: number, workoutExerciseId: number) => {
  const { data } = await api.get<ExerciseSet[]>(
    basePath(workoutId, workoutExerciseId),
  );
  return data;
};

export const getSet = async (
  workoutId: number,
  workoutExerciseId: number,
  id: number,
) => {
  const { data } = await api.get<ExerciseSet>(
    `${basePath(workoutId, workoutExerciseId)}/${id}`,
  );
  return data;
};

export const createSet = async (
  workoutId: number,
  workoutExerciseId: number,
  request: CreateExerciseSetRequest,
) => {
  const { data } = await api.post<ExerciseSet>(
    basePath(workoutId, workoutExerciseId),
    request,
  );
  return data;
};

export const updateSet = async (
  workoutId: number,
  workoutExerciseId: number,
  id: number,
  request: UpdateExerciseSetRequest,
) => {
  const { data } = await api.put<ExerciseSet>(
    `${basePath(workoutId, workoutExerciseId)}/${id}`,
    request,
  );
  return data;
};

export const deleteSet = async (
  workoutId: number,
  workoutExerciseId: number,
  id: number,
) => {
  await api.delete(`${basePath(workoutId, workoutExerciseId)}/${id}`);
};
