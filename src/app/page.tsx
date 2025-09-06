'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { AppRoutes } from '@/entities/common/model/routes';

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        // Редирект на мессенджер как основную страницу приложения
        router.push(AppRoutes.MESSANGER);
    }, [router]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
    );
}
