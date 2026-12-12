import { api } from './client';
import type {
  CreateWorkoutRequest,
  PagedResponse,
  UpdateWorkoutRequest,
  Workout,
  WorkoutQuery,
} from './types';

export async function getWorkouts(query: WorkoutQuery = {}) {
  const { data } = await api.get<PagedResponse<Workout>>('/workouts', {
    params: query,
  });
  return data;
}

export async function getWorkout(id: number) {
  const { data } = await api.get<Workout>(`/workouts/${id}`);
  return data;
}

export async function createWorkout(request: CreateWorkoutRequest) {
  const { data } = await api.post<Workout>('/workouts', request);
  return data;
}

export async function updateWorkout(id: number, request: UpdateWorkoutRequest) {
  const { data } = await api.put<Workout>(`/workouts/${id}`, request);
  return data;
}

export async function deleteWorkout(id: number) {
  await api.delete(`/workouts/${id}`);
}
