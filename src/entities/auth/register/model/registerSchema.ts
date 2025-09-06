import { z } from 'zod';

export const registerSchema = z
    .object({
        email: z.string().min(1, { message: 'Почта обязательна' }).email({ message: 'Некорректный формат почты' }),

        login: z
            .string()
            .min(3, { message: 'Логин должен содержать минимум 3 символа' })
            .max(30, { message: 'Логин не должен превышать 30 символов' }),

        first_name: z
            .string()
            .min(1, { message: 'Имя обязательно' })
            .max(50, { message: 'Имя не должно превышать 50 символов' }),

        second_name: z
            .string()
            .min(1, { message: 'Фамилия обязательна' })
            .max(50, { message: 'Фамилия не должна превышать 50 символов' }),

        phone: z
            .string()
            .min(1, { message: 'Телефон обязателен' })
            .regex(/^\+?[0-9\s()\-]{10,20}$/, {
                message: 'Некорректный формат телефона',
            }),

        password: z
            .string()
            .min(8, { message: 'Пароль должен содержать минимум 8 символов' })
            .regex(/[A-Z]/, { message: 'Пароль должен содержать хотя бы одну заглавную букву' })
            .regex(/[a-z]/, { message: 'Пароль должен содержать хотя бы одну строчную букву' })
            .regex(/[0-9]/, { message: 'Пароль должен содержать хотя бы одну цифру' }),

        confirmPassword: z.string().min(1, { message: 'Подтверждение пароля обязательно' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Пароли не совпадают',
        path: ['confirmPassword'],
    });

export type RegisterInput = z.infer<typeof registerSchema>;
