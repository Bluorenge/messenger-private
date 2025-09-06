'use client';

import { Search, Send } from 'lucide-react';

import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Avatar } from '@/shared/components/ui/avatar';
import { useAuth } from '@/entities/auth/login/model/useAuth';

const chats = [
    { id: 1, name: 'Андрей', message: 'Изображение', time: '12:49', hasUnread: true },
    { id: 2, name: 'Киноклуб', message: 'Вы: отлично', time: '12:00', hasUnread: false },
    {
        id: 3,
        name: 'Илья',
        message: 'Друзья, у меня для вас особенный выпуск новостей!...',
        time: '15:12',
        hasUnread: true,
    },
    { id: 4, name: 'Вадим', message: 'Вы: бла-бла', time: '11:00', hasUnread: false },
    {
        id: 5,
        name: 'тет-а-теты',
        message: 'И Human Interface Guidelines и Material Design рекомендуют...',
        time: 'Ср',
        hasUnread: false,
    },
    {
        id: 6,
        name: '1, 2, 3',
        message: 'Миллионы россиян ежедневно проводят десятки часов свое...',
        time: 'Пн',
        hasUnread: false,
    },
    {
        id: 7,
        name: 'Design Destroyer',
        message: 'В 2008 году художник Jon Rafman начал собирать...',
        time: 'Пн',
        hasUnread: false,
    },
    {
        id: 8,
        name: 'Day.',
        message: 'Так увлёкся работой по курсу, что совсем забыл его анонсир...',
        time: 'Май 2020',
        hasUnread: false,
    },
    {
        id: 9,
        name: 'Стас Рогозин',
        message: 'Можно или сегодня или завтра...',
        time: '12 Апр 2020',
        hasUnread: false,
    },
];

export default function MessangerPage() {
    const { user, logout } = useAuth();

    return (
        <div className="h-screen w-full flex">
            <div className="w-64 border-r bg-white flex flex-col">
                <div className="border-b p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center justify-between w-full">
                            <Button
                                variant="ghost"
                                className="font-medium"
                            >
                                Выбрать Чат
                            </Button>
                            <Button
                                onClick={logout}
                                variant="ghost"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                            >
                                Выйти
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="px-4 py-2 border-b">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>

                        <Input
                            placeholder="Поиск"
                            className="pl-10 bg-gray-100 border-none"
                        />
                    </div>
                </div>

                <div className="overflow-auto flex-1">
                    {chats.map((chat) => (
                        <div
                            key={chat.id}
                            className={`px-4 py-3 border-b hover:bg-gray-100 cursor-pointer ${chat.id === 3 ? 'bg-blue-50' : ''}`}
                        >
                            <div className="flex items-start">
                                <Avatar className="h-12 w-12 rounded-full bg-gray-200">
                                    <span className="text-xs text-gray-600">{chat.name.charAt(0)}</span>
                                </Avatar>

                                <div className="ml-3 flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium truncate">{chat.name}</p>
                                        <p className="text-xs text-gray-500">{chat.time}</p>
                                    </div>
                                    <div className="flex items-center">
                                        <p className="text-sm text-gray-500 truncate">{chat.message}</p>
                                    </div>
                                </div>

                                {chat.hasUnread && <div className="ml-2 mt-1 h-2 w-2 bg-blue-500 rounded-full"></div>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col bg-slate-100">
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <div className="text-center text-gray-500">Выберите чат чтобы отправить сообщение</div>
                </div>

                <div className="border-t bg-white p-4 hidden">
                    <div className="flex items-center space-x-2">
                        <Input
                            placeholder="Напишите сообщение..."
                            className="flex-1"
                        />

                        <Button size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
