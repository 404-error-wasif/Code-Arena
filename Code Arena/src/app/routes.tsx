import { createBrowserRouter } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { Dashboard } from './pages/Dashboard';
import { ProblemArchive } from './pages/ProblemArchive';
import { ProblemSolving } from './pages/ProblemSolving';
import { SubmissionsPage } from './pages/SubmissionsPage';
import { ContestsPage } from './pages/ContestsPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ContestDashboard } from './pages/ContestDashboard';

function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#1E56A0] mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Page not found</p>
        <a
          href="/"
          className="px-6 py-3 bg-[#1E56A0] text-white rounded-md hover:bg-[#1E56A0]/90 transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/register',
    element: <RegistrationPage />,
  },
  {
    path: '/login',
    element: <RegistrationPage />, // Using same component for demo
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/problems',
    element: <ProblemArchive />,
  },
  {
    path: '/problems/:id',
    element: <ProblemSolving />,
  },
  {
    path: '/submissions',
    element: <SubmissionsPage />,
  },
  {
    path: '/contests',
    element: <ContestsPage />,
  },
  {
    path: '/contests/:id',
    element: <ContestDashboard />,
  },
  {
    path: '/leaderboard',
    element: <LeaderboardPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);