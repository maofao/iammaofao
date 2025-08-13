export type Theme = 'classic' | 'symbiote';

export const themeConfig = {
  fontFamily: {
    sans: ['Homoarakhn Cyrillic', 'serif'],
    serif: ['Homoarakhn Cyrillic', 'serif'],
    mono: ['Homoarakhn Cyrillic', 'serif'],
    homoarakhn: ['Homoarakhn Cyrillic', 'serif'],
  },
  classic: {
    background: 'bg-gradient-to-br from-red-900 via-red-800 to-blue-900',
    primary: 'text-red-500',
    secondary: 'text-blue-400',
    accent: 'text-green-400',
    border: 'border-red-500/30',
    borderHover: 'hover:border-red-500/60',
    buttonPrimary: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
    buttonSecondary: 'border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white',
    cardBg: 'bg-black/30',
    gradient: 'from-red-500 to-blue-500',
    description: 'Добро пожаловать в мой цифровой мир! Я веб-разработчик, который создает удивительные веб-приложения с паучьей ловкостью и скоростью.'
  },
  symbiote: {
    background: 'bg-gradient-to-br from-gray-900 via-black to-purple-900',
    primary: 'text-purple-500',
    secondary: 'text-gray-300',
    accent: 'text-green-400',
    border: 'border-purple-500/30',
    borderHover: 'hover:border-purple-500/60',
    buttonPrimary: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
    buttonSecondary: 'border-gray-500 text-gray-300 hover:bg-gray-500 hover:text-white',
    cardBg: 'bg-black/50',
    gradient: 'from-purple-500 to-gray-500',
    description: 'Добро пожаловать в темную сторону веб-разработки! Я создаю мощные приложения с силой симбиота и темной магией кода.'
  }
} as const;

export const STORAGE_KEY = 'theme';
export const DEFAULT_THEME: Theme = 'classic'; 