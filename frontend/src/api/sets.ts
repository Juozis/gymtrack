import { api } from './client';
import type {
  CreateExerciseSetRequest,
  ExerciseSet,
  UpdateExerciseSetRequest,
} from './types';

const basePath = (workoutId: number, workoutExerciseId: number) =>
  `/workouts/${workoutId}/exercises/${workoutExerciseId}/sets`;

export async function getSets(workoutId: number, workoutExerciseId: number) {
  const { data } = await api.get<ExerciseSet[]>(
    basePath(workoutId, workoutExerciseId),
  );
  return data;
}

export async function getSet(
  workoutId: number,
  workoutExerciseId: number,
  id: number,
) {
  const { data } = await api.get<ExerciseSet>(
    `${basePath(workoutId, workoutExerciseId)}/${id}`,
  );
  return data;
}

export async function createSet(
  workoutId: number,
  workoutExerciseId: number,
  request: CreateExerciseSetRequest,
) {
  const { data } = await api.post<ExerciseSet>(
    basePath(workoutId, workoutExerciseId),
    request,
  );
  return data;
}

export async function updateSet(
  workoutId: number,
  workoutExerciseId: number,
  id: number,
  request: UpdateExerciseSetRequest,
) {
  const { data } = await api.put<ExerciseSet>(
    `${basePath(workoutId, workoutExerciseId)}/${id}`,
    request,
  );
  return data;
}

export async function deleteSet(
  workoutId: number,
  workoutExerciseId: number,
  id: number,
) {
  await api.delete(`${basePath(workoutId, workoutExerciseId)}/${id}`);
}
