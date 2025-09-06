'use client';
import { useMutation } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Label } from '@/shared/components/ui/label';
import { StyleVariants, ThemeToggle } from '@/features/theme';
import { FETCH_METHOD, fetchData } from '@/shared/model';
import { AppRoutes } from '@/entities/common/model/routes';
import { RegisterInput, registerSchema } from '@/entities/auth/register';
import { AUTH_URLS } from '@/entities/common/model/urls';

type RegisterData = Omit<RegisterInput, 'confirmPassword'>;

export default function RegistrationForm() {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const { mutate, isError, isPending, error } = useMutation({
        mutationFn: async (data: RegisterData) => {
            const response = await fetchData(AUTH_URLS.REGISTER, {
                method: FETCH_METHOD.POST,
                body: data,
            });

            return response;
        },
        onSuccess: (data) => {
            router.push(AppRoutes.MESSANGER);
        },
    });

    return (
        <form
            onSubmit={handleSubmit((data) => {
                // Удаляем confirmPassword перед отправкой на сервер
                const { confirmPassword, ...dataToSubmit } = data;
                mutate(dataToSubmit);
            })}
            className="flex justify-center items-center min-h-screen"
        >
            <Card className="w-full max-w-md">
                <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-bold text-center">Регистрация</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label
                            htmlFor="email"
                            className="text-xs text-gray-500"
                        >
                            Почта
                        </Label>
                        <Input
                            {...register('email')}
                            id="email"
                            placeholder=""
                            defaultValue="test@example.com"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="login"
                            className="text-xs text-gray-500"
                        >
                            Логин
                        </Label>
                        <Input
                            {...register('login')}
                            id="login"
                            placeholder=""
                            defaultValue="testuser"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.login && <p className="text-red-500 text-xs mt-1">{errors.login.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="first_name"
                            className="text-xs text-gray-500"
                        >
                            Имя
                        </Label>
                        <Input
                            {...register('first_name')}
                            id="first_name"
                            placeholder=""
                            defaultValue="Иван"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="second_name"
                            className="text-xs text-gray-500"
                        >
                            Фамилия
                        </Label>
                        <Input
                            {...register('second_name')}
                            id="second_name"
                            placeholder=""
                            defaultValue="Петров"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.second_name && (
                            <p className="text-red-500 text-xs mt-1">{errors.second_name.message}</p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="phone"
                            className="text-xs text-gray-500"
                        >
                            Телефон
                        </Label>
                        <Input
                            {...register('phone')}
                            id="phone"
                            placeholder=""
                            defaultValue="+79991234567"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="password"
                            className="text-xs text-gray-500"
                        >
                            Пароль
                        </Label>
                        <Input
                            {...register('password')}
                            id="password"
                            type="password"
                            placeholder=""
                            defaultValue="Password123"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <Label
                            htmlFor="password-confirm"
                            className="text-xs text-gray-500"
                        >
                            Пароль (еще раз)
                        </Label>
                        <Input
                            {...register('confirmPassword')}
                            id="password-confirm"
                            type="password"
                            placeholder=""
                            defaultValue="Password123"
                            className="border-b border-t-0 border-l-0 border-r-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    {isError && (
                        <div>
                            <p className="text-red-500 text-xs">
                                {error instanceof Error ? error.message : 'Произошла ошибка'}
                            </p>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="flex flex-col pt-2 space-y-2">
                    <Button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        disabled={isPending}
                    >
                        {isPending && <Loader2 className="animate-spin mr-2" />}
                        Создать профиль
                    </Button>

                    <Link
                        href={AppRoutes.LOGIN}
                        className="text-blue-600 hover:underline text-center"
                    >
                        Войти
                    </Link>
                </CardFooter>

                <ThemeToggle style={StyleVariants.FixedTopRight} />
            </Card>
        </form>
    );
}
