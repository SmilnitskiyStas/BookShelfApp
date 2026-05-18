export const Colors = {
  brand: '#7C3AED',
  brandLight: '#A78BFA',
  brandDark: '#5B21B6',

  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    border: '#E5E7EB',
    text: '#1C1C1E',
    textSecondary: '#6B7280',
    tabBar: '#FFFFFF',
    card: '#FFFFFF',
  },
  dark: {
    background: '#1C1C1E',
    surface: '#2C2C2E',
    border: '#3A3A3C',
    text: '#FFFFFF',
    textSecondary: '#9CA3AF',
    tabBar: '#1C1C1E',
    card: '#2C2C2E',
  },

  status: {
    want_to_read: '#6B7280',
    reading: '#7C3AED',
    finished: '#10B981',
    paused: '#F59E0B',
  },

  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
} as const;

export const QUOTE_TAGS = [
  'мотивація',
  'філософія',
  'гумор',
  'важливе',
  'думки',
  'інше',
] as const;

export const BOOK_STATUS_LABELS: Record<string, string> = {
  want_to_read: 'Хочу прочитати',
  reading: 'Читаю',
  finished: 'Прочитав',
  paused: 'Призупинено',
};
