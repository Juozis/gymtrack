export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  workouts: '/workouts',
  workout: (id: number) => `/workouts/${id}`,
  progress: '/progress',
} as const;
