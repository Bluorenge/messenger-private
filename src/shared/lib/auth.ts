import { create } from 'zustand';

import { AUTH_URLS } from '@/entities/common/model/urls';
import { fetchData } from '@/shared/model';

export interface User {
    id: string;
    login: string;
    // Добавьте другие поля пользователя по необходимости
}

interface AuthState {
    user: User | null;
    setUser: (user: User | null) => void;
    clearUser: () => void;
}

// Zustand store только для локального состояния
export const useAuthStore = create<AuthState>((set) => ({
    user: null,

    setUser: (user) => {
        set({ user });
    },

    clearUser: () => {
        set({ user: null });
    },
}));

// Функция для запроса данных пользователя (используется в TanStack Query)
export const fetchCurrentUser = async (): Promise<User> => {
    return await fetchData(AUTH_URLS.USER);
};
