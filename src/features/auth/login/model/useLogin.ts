import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { AUTH_URLS } from '@/entities/common/model/urls';
import { FETCH_METHOD, fetchData } from '@/shared/model';
import { AppRoutes } from '@/entities/common/model/routes';
import { useAuth } from '@/entities/auth/login/model/useAuth';
import type { LoginInput } from '@/entities/auth/login';

export const useLogin = () => {
    const router = useRouter();
    const { setUser } = useAuth();

    const {
        mutate: loginIn,
        isError,
        isPending,
        error,
    } = useMutation({
        mutationFn: async (data: LoginInput) => {
            const response = await fetchData(AUTH_URLS.LOGIN, {
                method: FETCH_METHOD.POST,
                body: data,
            });

            return response;
        },
        onSuccess: async (data) => {
            // Получаем данные пользователя после успешного входа
            try {
                const user = await fetchData(AUTH_URLS.USER);
                setUser(user);

                router.push(AppRoutes.MESSANGER);
            } catch (error) {
                console.error('Ошибка получения данных пользователя:', error);
            }
        },
        async onError(error) {
            if (error.message === 'User already in system') {
                try {
                    const user = await fetchData(AUTH_URLS.USER);
                    setUser(user);

                    router.push(AppRoutes.MESSANGER);
                } catch (fetchError) {
                    console.error('Ошибка получения данных пользователя:', fetchError);
                }
            }
        },
    });

    return {
        loginIn,
        isError,
        isPending,
        error,
    };
};
