import { AUTH_URLS } from '@/entities/common/model/urls';
import { fetchData } from '@/shared/model';
import type { User } from '../model/types';

// Функция для запроса данных пользователя (используется в TanStack Query)
export const fetchCurrentUser = async (): Promise<User> => {
    return await fetchData(AUTH_URLS.USER);
};
