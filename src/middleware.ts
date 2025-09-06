import { NextRequest, NextResponse } from 'next/server';

// Публичные маршруты, которые не требуют аутентификации
const publicRoutes = ['/login', '/register'];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    
    // Пропускаем все системные файлы и API маршруты
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/.well-known') || // Добавляем системные файлы
        pathname.includes('.') || // Все файлы с расширениями
        pathname === '/favicon.ico'
    ) {
        return NextResponse.next();
    }

    console.log("Processing pathname: ", pathname);

    // Проверяем, является ли маршрут публичным
    const isPublicRoute = publicRoutes.includes(pathname);

    // Получаем токен из cookies
    const token = request.cookies.get('authCookie')?.value;

    // Если нет токена и это не публичный маршрут - редирект на логин
    if (!token && !isPublicRoute) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Если есть токен, проверяем его валидность
    if (token) {
        try {
            // Проверяем токен через API
            const apiUrl = new URL('/api/auth/user', request.url); // Исправляем путь
            const response = await fetch(apiUrl, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Cookie: request.headers.get('cookie') || '',
                },
            });

            console.log("Token validation response status:", response.status);

            // Если токен невалидный и это не публичный маршрут
            if (!response.ok && !isPublicRoute) {
                console.log("Invalid token, redirecting to login");
                const loginUrl = new URL('/login', request.url);
                loginUrl.searchParams.set('redirect', pathname);

                // Удаляем невалидный токен
                const redirectResponse = NextResponse.redirect(loginUrl);
                redirectResponse.cookies.delete('authCookie');
                return redirectResponse;
            }

            // Если пользователь аутентифицирован и пытается попасть на публичные страницы
            if (response.ok && isPublicRoute) {
                console.log("Authenticated user on public route, redirecting to messanger");
                return NextResponse.redirect(new URL('/messanger', request.url));
            }
        } catch (error) {
            // В случае ошибки при проверке токена
            console.error('Ошибка проверки токена:', error);

            if (!isPublicRoute) {
                console.log("Error validating token, redirecting to login");
                const loginUrl = new URL('/login', request.url);
                loginUrl.searchParams.set('redirect', pathname);
                return NextResponse.redirect(loginUrl);
            }
        }
    }

    console.log("Allowing request to proceed");
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Применяем middleware ко всем маршрутам кроме:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - .well-known (системные файлы)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|\\.well-known).*)',
    ],
};
