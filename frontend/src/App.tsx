import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

// Layouts
import PublicLayout from '@/layouts/PublicLayout';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';

// Pages publiques
import HomePage from '@/pages/public/HomePage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import JobsPage from '@/pages/public/JobsPage';
import JobDetailPage from '@/pages/public/JobDetailPage';

// Pages privées candidat
import DashboardPage from '@/pages/candidate/DashboardPage';
import ApplicationsPage from '@/pages/candidate/ApplicationsPage';
import MissionsPage from '@/pages/candidate/MissionsPage';
import ProfilePage from '@/pages/candidate/ProfilePage';

// Pages privées employeur
import EmployerDashboardPage from '@/pages/employer/DashboardPage';
import JobManagementPage from '@/pages/employer/JobManagementPage';
import CandidatesPage from '@/pages/employer/CandidatesPage';

// Pages utilitaires
import NotFoundPage from '@/pages/NotFoundPage';
import LoadingPage from '@/pages/LoadingPage';

// Guards
import PrivateRoute from '@/components/guards/PrivateRoute';
import RoleGuard from '@/components/guards/RoleGuard';

function App() {
  const { isAuthenticated, user, isLoading } = useAuthStore();

  // Afficher l'écran de chargement pendant l'initialisation
  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Routes publiques */}
        <Route
          path="/*"
          element={
            <PublicLayout>
              <Routes>
                <Route index element={<HomePage />} />
                <Route path="jobs" element={<JobsPage />} />
                <Route path="jobs/:id" element={<JobDetailPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PublicLayout>
          }
        />

        {/* Routes privées */}
        <Route
          path="/app/*"
          element={
            <PrivateRoute>
              <AuthenticatedLayout>
                <Routes>
                  {/* Routes communes */}
                  <Route path="profile" element={<ProfilePage />} />

                  {/* Routes candidat */}
                  <Route
                    path="dashboard"
                    element={
                      <RoleGuard allowedRoles={['candidate']}>
                        <DashboardPage />
                      </RoleGuard>
                    }
                  />
                  <Route
                    path="applications"
                    element={
                      <RoleGuard allowedRoles={['candidate']}>
                        <ApplicationsPage />
                      </RoleGuard>
                    }
                  />
                  <Route
                    path="missions"
                    element={
                      <RoleGuard allowedRoles={['candidate']}>
                        <MissionsPage />
                      </RoleGuard>
                    }
                  />

                  {/* Routes employeur */}
                  <Route
                    path="employer/dashboard"
                    element={
                      <RoleGuard allowedRoles={['employer']}>
                        <EmployerDashboardPage />
                      </RoleGuard>
                    }
                  />
                  <Route
                    path="employer/jobs"
                    element={
                      <RoleGuard allowedRoles={['employer']}>
                        <JobManagementPage />
                      </RoleGuard>
                    }
                  />
                  <Route
                    path="employer/candidates"
                    element={
                      <RoleGuard allowedRoles={['employer']}>
                        <CandidatesPage />
                      </RoleGuard>
                    }
                  />

                  {/* Route par défaut - redirection selon le rôle */}
                  <Route
                    index
                    element={
                      user?.role === 'employer' 
                        ? <EmployerDashboardPage />
                        : <DashboardPage />
                    }
                  />
                  
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </AuthenticatedLayout>
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;