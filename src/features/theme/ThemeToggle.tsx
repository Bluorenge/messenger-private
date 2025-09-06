'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/shared/components/ui/button';
import { useIsClient } from '@/shared/hooks';

export enum StyleVariants {
    FixedTopRight = 'fixedTopRight',
}

interface ThemeToggleProps {
    style?: StyleVariants;
}

export default function ThemeToggle({ style = StyleVariants.FixedTopRight }: ThemeToggleProps) {
    const { setTheme, theme } = useTheme();
    const { isClient } = useIsClient();

    const styleVariants = {
        fixedTopRight: 'fixed top-2 right-2',
    };

    if (!isClient) {
        return null;
    }

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <Button
            onClick={toggleTheme}
            className={styleVariants[style]}
            variant="outline"
            size="icon"
            aria-label="Toggle theme"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}
