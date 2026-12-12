import { api } from './client';
import type {
  CreateWorkoutExerciseRequest,
  UpdateWorkoutExerciseRequest,
  WorkoutExercise,
} from './types';

const basePath = (workoutId: number) => `/workouts/${workoutId}/exercises`;

export const getWorkoutExercises = async (workoutId: number) => {
  const { data } = await api.get<WorkoutExercise[]>(basePath(workoutId));
  return data;
};

export const getWorkoutExercise = async (workoutId: number, id: number) => {
  const { data } = await api.get<WorkoutExercise>(
    `${basePath(workoutId)}/${id}`,
  );
  return data;
};

export const createWorkoutExercise = async (
  workoutId: number,
  request: CreateWorkoutExerciseRequest,
) => {
  const { data } = await api.post<WorkoutExercise>(
    basePath(workoutId),
    request,
  );
  return data;
};

export const updateWorkoutExercise = async (
  workoutId: number,
  id: number,
  request: UpdateWorkoutExerciseRequest,
) => {
  const { data } = await api.put<WorkoutExercise>(
    `${basePath(workoutId)}/${id}`,
    request,
  );
  return data;
};

export const deleteWorkoutExercise = async (workoutId: number, id: number) => {
  await api.delete(`${basePath(workoutId)}/${id}`);
};
