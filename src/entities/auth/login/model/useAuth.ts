import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useAuthStore, fetchCurrentUser, User } from '@/entities/auth/user';
import { AppRoutes } from '@/entities/common/model/routes';

export const useAuth = () => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user: localUser, setUser, clearUser } = useAuthStore();

    // TanStack Query для серверных запросов
    const {
        data: serverUser,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['auth', 'user'],
        queryFn: fetchCurrentUser,
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 минут
        enabled: !localUser, // Запрашиваем только если нет локальных данных
    });

    // Синхронизируем серверные данные с локальным состоянием
    useEffect(() => {
        if (serverUser && !localUser) {
            setUser(serverUser);
        }
    }, [serverUser, localUser, setUser]);

    const logout = async () => {
        try {
            clearUser();
            queryClient.clear();

            router.push(AppRoutes.LOGIN);
        } catch (error) {
            console.error('Ошибка при выходе:', error);
        }
    };

    const updateUser = (userData: User | null) => {
        setUser(userData);

        queryClient.setQueryData(['auth', 'user'], userData);
    };

    // Используем локальные данные если есть, иначе серверные
    const currentUser = localUser || serverUser;

    return {
        user: currentUser,
        isLoading,
        error,
        isAuthenticated: !!currentUser,
        logout,
        setUser: updateUser,
        refetch,
    };
};
