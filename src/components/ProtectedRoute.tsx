import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { UserRole } from '../types';

interface Props {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    const redirects: Record<UserRole, string> = {
      admin: '/admin',
      parent: '/parent',
      volunteer: '/volunteer',
    };
    return <Navigate to={redirects[user.role]} replace />;
  }

  return <>{children}</>;
}
