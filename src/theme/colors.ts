export const colors = {
  // Dark Theme (Midnight Crypto - matching your web dashboard)
  dark: {
    primary: '#4A90E2',
    secondary: '#1ABC9C',
    background: '#0F1419',
    surface: '#1A2332',
    card: '#212D40',
    cardHover: '#2A3850',
    text: '#FFFFFF',
    textSecondary: '#8B95A5',
    textTertiary: '#5A6472',
    border: '#2D3748',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    chartOrange: '#F97316',
    chartBlue: '#6366F1',
    chartGray: '#6B7280',
    chartTeal: '#14B8A6',
  },

  // Light Theme
  light: {
    primary: '#4A90E2',
    secondary: '#1ABC9C',
    background: '#F5F7FA',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    cardHover: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    border: '#E5E7EB',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    chartOrange: '#F97316',
    chartBlue: '#6366F1',
    chartGray: '#6B7280',
    chartTeal: '#14B8A6',
  },
};

export type Theme = typeof colors.dark;
