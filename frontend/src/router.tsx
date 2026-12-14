import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/Layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { ROUTES } from '@/constants/routes';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { WorkoutDetailPage } from '@/pages/WorkoutDetailPage';
import { WorkoutsPage } from '@/pages/WorkoutsPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: ROUTES.login, element: <LoginPage /> },
      { path: ROUTES.register, element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: ROUTES.workouts, element: <WorkoutsPage /> },
          { path: ROUTES.workoutPattern, element: <WorkoutDetailPage /> },
          { path: ROUTES.progress, element: <ProgressPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
