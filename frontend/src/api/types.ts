// TypeScript versions of the backend DTOs (backend/GymTrack.Api/Dtos).
// The API sends camelCase JSON, enums as strings and dates as "YYYY-MM-DD".

// --- Shared ---

export interface Link {
  href: string;
}

export interface Resource {
  _links: Record<string, Link>;
}

export interface DateRangeQuery {
  from?: string;
  to?: string;
}

export interface PagedResponse<T> extends Resource {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string | null;
}

export interface ValidationProblemDetails extends ProblemDetails {
  errors: Record<string, string[]>;
}

// --- Enums ---

export const MUSCLE_GROUPS = [
  'Chest',
  'Back',
  'Legs',
  'Shoulders',
  'Arms',
  'Core',
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export type UserRole = 'User' | 'Admin';

// --- Auth ---

export interface User {
  id: number;
  email: string;
  displayName: string;
  role: UserRole;
}

export interface AccessToken {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
}

export interface RegisterRequest {
  email: string;
  displayName: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// --- Exercises ---

export interface Exercise extends Resource {
  id: number;
  name: string;
  description: string | null;
  muscleGroup: MuscleGroup;
}

export interface CreateExerciseRequest {
  name: string;
  description?: string | null;
  muscleGroup: MuscleGroup;
}

export type UpdateExerciseRequest = CreateExerciseRequest;

export interface ProgressEntry {
  workoutId: number;
  date: string;
  maxWeightKg: number;
  totalReps: number;
  volumeKg: number;
}

export interface ExerciseProgress {
  exerciseId: number;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  personalBestKg: number | null;
  totalWorkouts: number;
  entries: ProgressEntry[];
}

// --- Workouts ---

export interface Workout extends Resource {
  id: number;
  date: string;
  durationMinutes: number;
  title: string;
  description: string | null;
}

export interface CreateWorkoutRequest {
  date: string;
  durationMinutes: number;
  title: string;
  description?: string | null;
}

export type UpdateWorkoutRequest = CreateWorkoutRequest;

export interface WorkoutQuery extends DateRangeQuery {
  page?: number;
  pageSize?: number;
}

// --- Workout exercises ---

export interface WorkoutExercise extends Resource {
  id: number;
  workoutId: number;
  exerciseId: number;
  exerciseName: string;
  exerciseNumber: number;
  notes: string | null;
}

export interface CreateWorkoutExerciseRequest {
  exerciseId: number;
  exerciseNumber: number;
  notes?: string | null;
}

export interface UpdateWorkoutExerciseRequest {
  exerciseNumber: number;
  notes?: string | null;
}

// --- Sets ---

export interface ExerciseSet extends Resource {
  id: number;
  workoutExerciseId: number;
  setNumber: number;
  weightKg: number;
  reps: number;
}

export interface CreateExerciseSetRequest {
  setNumber: number;
  weightKg: number;
  reps: number;
}

export type UpdateExerciseSetRequest = CreateExerciseSetRequest;
