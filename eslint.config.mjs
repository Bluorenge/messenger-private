import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierPlugin from 'eslint-plugin-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends('next/core-web-vitals', 'next/typescript'),

    {
        plugins: {
            'react-hooks': reactHooksPlugin,
            prettier: prettierPlugin,
        },

        rules: {
            // Prettier как основной форматтер
            'prettier/prettier': 'error',

            // Правила React
            'react-hooks/exhaustive-deps': 0,
            'react/jsx-max-props-per-line': [1],
            'react/jsx-first-prop-new-line': [1, 'multiline'],
            'react/jsx-closing-bracket-location': [1],

            // TypeScript правила
            '@typescript-eslint/no-unused-vars': 0,
            '@typescript-eslint/no-explicit-any': 0,

            // Логические правила
            eqeqeq: 'error', // === вместо ==
            curly: 'error', // обязательные фигурные скобки
            'no-undef': 'warn',
            'array-callback-return': 'error', // return в коллбеках массивов
            'no-const-assign': 'error',
            'no-sparse-arrays': 'warn', // предупреждение о дырках в массивах

            'padding-line-between-statements': [
                'error',
                {
                    blankLine: 'always',
                    prev: 'function',
                    next: 'function',
                },
                {
                    blankLine: 'always',
                    prev: 'function',
                    next: 'block',
                },
                {
                    blankLine: 'always',
                    prev: 'block',
                    next: 'function',
                },
            ],
        },
        ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    },
];

export default eslintConfig;
