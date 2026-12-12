import { api } from './client';
import type {
  CreateWorkoutExerciseRequest,
  UpdateWorkoutExerciseRequest,
  WorkoutExercise,
} from './types';

const basePath = (workoutId: number) => `/workouts/${workoutId}/exercises`;

export async function getWorkoutExercises(workoutId: number) {
  const { data } = await api.get<WorkoutExercise[]>(basePath(workoutId));
  return data;
}

export async function getWorkoutExercise(workoutId: number, id: number) {
  const { data } = await api.get<WorkoutExercise>(
    `${basePath(workoutId)}/${id}`,
  );
  return data;
}

export async function createWorkoutExercise(
  workoutId: number,
  request: CreateWorkoutExerciseRequest,
) {
  const { data } = await api.post<WorkoutExercise>(
    basePath(workoutId),
    request,
  );
  return data;
}

export async function updateWorkoutExercise(
  workoutId: number,
  id: number,
  request: UpdateWorkoutExerciseRequest,
) {
  const { data } = await api.put<WorkoutExercise>(
    `${basePath(workoutId)}/${id}`,
    request,
  );
  return data;
}

export async function deleteWorkoutExercise(workoutId: number, id: number) {
  await api.delete(`${basePath(workoutId)}/${id}`);
}
