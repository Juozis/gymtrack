import { api } from './client';
import type {
  CreateWorkoutRequest,
  PagedResponse,
  UpdateWorkoutRequest,
  Workout,
  WorkoutQuery,
} from './types';

export const getWorkouts = async (query: WorkoutQuery = {}) => {
  const { data } = await api.get<PagedResponse<Workout>>('/workouts', {
    params: query,
  });
  return data;
};

export const getWorkout = async (id: number) => {
  const { data } = await api.get<Workout>(`/workouts/${id}`);
  return data;
};

export const createWorkout = async (request: CreateWorkoutRequest) => {
  const { data } = await api.post<Workout>('/workouts', request);
  return data;
};

export const updateWorkout = async (
  id: number,
  request: UpdateWorkoutRequest,
) => {
  const { data } = await api.put<Workout>(`/workouts/${id}`, request);
  return data;
};

export const deleteWorkout = async (id: number) => {
  await api.delete(`/workouts/${id}`);
};
