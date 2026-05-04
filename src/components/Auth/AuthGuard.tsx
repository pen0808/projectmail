import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

interface AuthGuardProps {
    children: React.ReactNode;
    requireAuth?: boolean;
}

export default function AuthGuard({ children, requireAuth = true }: AuthGuardProps) {
    const { session, loading, initialized, initialize } = useAuthStore();
    const location = useLocation();

    useEffect(() => {
        if (!initialized) {
            initialize();
        }
    }, [initialized, initialize]);

    if (loading || !initialized) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                fontFamily: 'var(--sys-font-body)'
            }}>
                Loading...
            </div>
        );
    }

    if (requireAuth && !session) {
        // Redirect to login but save the location they were trying to access
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // if (!requireAuth && session) {
    //     // If they are logged in and try to access login/signup, redirect to app
    //     return <Navigate to="/app" replace />;
    // }

    return <>{children}</>;
}
