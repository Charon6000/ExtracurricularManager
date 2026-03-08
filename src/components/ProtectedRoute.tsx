import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { UserRole } from '../types';

interface Props {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <div className="text-center text-slate-400 py-8">Ładowanie...</div>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    const redirects: Record<UserRole, string> = {
      admin: '/admin',
      superadmin: '/admin',
      parent: '/parent',
      volunteer: '/volunteer',
    };
    return <Navigate to={redirects[user.role] ?? '/'} replace />;
  }

  return <>{children}</>;
}
