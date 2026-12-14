export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  workouts: '/workouts',
  workout: (id: number) => `/workouts/${id}`,
  workoutPattern: '/workouts/:workoutId',
  progress: '/progress',
} as const;
