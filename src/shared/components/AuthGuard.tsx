'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/entities/auth/login/model/useAuth';
import { AppRoutes } from '@/entities/common/model/routes';

interface AuthGuardProps {
    children: ReactNode;
    fallback?: ReactNode;
}

export const AuthGuard = ({ children, fallback }: AuthGuardProps) => {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push(AppRoutes.LOGIN);
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            fallback || (
                <div className="flex items-center justify-center min-h-screen">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
                </div>
            )
        );
    }

    if (!user) {
        return null;
    }

    return <>{children}</>;
};
