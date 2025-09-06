import { API_URL } from '@/entities/common/model/global';

export enum FETCH_METHOD {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE',
}

const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
};

interface Options {
    method: FETCH_METHOD;
    body?: any;
    headers?: {
        [key: string]: string;
    };
}

// Создаем интерфейс для ошибки API
export interface ApiError extends Error {
    status?: number;
    data?: any;
}

export const fetchData = async (
    path: string,
    options: Options = {
        method: FETCH_METHOD.GET,
        headers: DEFAULT_HEADERS,
    },
) => {
    const { method = FETCH_METHOD.GET, body, headers = DEFAULT_HEADERS } = options;

    try {
        const isFormData = body instanceof FormData;

        const response = await fetch(`${API_URL}${path}`, {
            method,
            headers: isFormData ? undefined : headers, // иначе boundary не будет
            credentials: 'include',
            body: isFormData ? body : JSON.stringify(body),
        });

        const data = await response.json();

        // Проверяем, был ли запрос успешным
        if (!response.ok) {
            // Создаем расширенный объект ошибки
            const error = new Error(data.reason || 'Произошла ошибка сервера') as ApiError;
            error.status = response.status;
            error.data = data;

            throw error;
        }

        return data;
    } catch (error) {
        // Если это ошибка сети (например, нет соединения)
        if (error instanceof TypeError && error.message.includes('fetch')) {
            const networkError = new Error('Проблема с подключением к серверу') as ApiError;
            console.error('Network error:', networkError);
            throw networkError;
        }

        // Пробрасываем ошибку дальше (включая нашу ApiError)
        console.error('Error fetching data:', error);
        throw error;
    }
};
