import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: [
      'lambda/**',
      'scripts/**',
      'config/**',
      '.history/**',
      'public/**',
      'dist/**',
      '.umi/**',
      'mock/**',
      'src/routeTree.gen.ts',
    ],
  },
  {
    // TypeScript 7 不再提供 typescript-eslint 所需的 JS API，
    // TS/TSX 由 oxlint 检查，这里只负责 JS/配置文件。
    files: ['**/*.{js,jsx,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        page: 'readonly',
        REACT_APP_ENV: 'readonly',
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-console': 'off',
    },
  },
];
