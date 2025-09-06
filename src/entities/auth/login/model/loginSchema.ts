import { z } from 'zod';

export const loginSchema = z.object({
    login: z
        .string()
        .min(3, 'Минимум 3 символа')
        .regex(/^[a-zA-Z0-9]+$/, 'Некорректный логин'),
    password: z.string().min(6, 'Минимум 6 символов'),
});

export type LoginInput = z.infer<typeof loginSchema>;
