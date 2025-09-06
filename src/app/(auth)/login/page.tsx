'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/shared/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/shared/components/ui/card';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { AppRoutes } from '@/entities/common/model/routes';
import { LoginInput, loginSchema } from '@/entities/auth/login';
import { StyleVariants, ThemeToggle } from '@/features/theme';
import { useLogin } from '@/features/auth/login';

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const { loginIn, isError, isPending, error } = useLogin();

    return (
        <div className="flex justify-center items-center min-h-screen px-2.5">
            <Card className="w-full max-w-md">
                <form onSubmit={handleSubmit((data) => loginIn(data))}>
                    <CardHeader className="space-y-1 mb-4">
                        <CardTitle className="text-2xl font-bold text-center">Авторизация</CardTitle>

                        <CardDescription className="text-center">Введите ваши данные для входа</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4 mb-8">
                        <div className="space-y-2">
                            <Label htmlFor="login">Логин</Label>
                            <Input
                                {...register('login')}
                                id="login"
                                placeholder="Введите ваш логин"
                            />
                            {errors.login && <p className="text-red-500 text-xs mt-1">{errors.login.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Пароль</Label>
                            <Input
                                {...register('password')}
                                id="password"
                                type="password"
                                placeholder="Введите ваш пароль"
                            />
                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                        </div>

                        {isError && (
                            <div className="text-red-500 text-sm">
                                {error instanceof Error ? error.message : 'Произошла ошибка'}
                            </div>
                        )}
                    </CardContent>

                    <CardFooter className="flex flex-col space-y-2">
                        <Button
                            type="submit"
                            className="w-full"
                        >
                            {isPending && <Loader2 className="animate-spin mr-2" />}
                            Login
                        </Button>

                        <div className="text-center text-sm">
                            Нет аккаунта?{' '}
                            <Link
                                href={AppRoutes.REGISTER}
                                className="text-blue-600 hover:underline"
                            >
                                Зарегистрироваться
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>

            <ThemeToggle style={StyleVariants.FixedTopRight} />
        </div>
    );
}
