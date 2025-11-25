export const COLORS = {
  primary: '#6366F1',
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  
  secondary: '#EC4899',
  secondaryLight: '#F472B6',
  
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSecondary: '#F1F5F9',
  
  text: '#1E293B',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  
  border: '#E2E8F0',
  shadow: '#000000',
  
  mood: {
    amazing: '#10B981',
    good: '#22D3EE',
    okay: '#FBBF24',
    bad: '#F97316',
    terrible: '#EF4444',
  },
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
};

export const SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 32,
  
  padding: 16,
  margin: 16,
  radius: 12,
  radiusLg: 20,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const MOODS = [
  { id: 5, emoji: '😄', label: 'Amazing', color: COLORS.mood.amazing },
  { id: 4, emoji: '🙂', label: 'Good', color: COLORS.mood.good },
  { id: 3, emoji: '😐', label: 'Okay', color: COLORS.mood.okay },
  { id: 2, emoji: '😔', label: 'Bad', color: COLORS.mood.bad },
  { id: 1, emoji: '😢', label: 'Terrible', color: COLORS.mood.terrible },
];

export const ACTIVITIES = [
  { id: 'work', emoji: '💼', label: 'Work' },
  { id: 'exercise', emoji: '🏃', label: 'Exercise' },
  { id: 'family', emoji: '👨‍👩‍👧', label: 'Family' },
  { id: 'friends', emoji: '👥', label: 'Friends' },
  { id: 'hobby', emoji: '🎨', label: 'Hobby' },
  { id: 'rest', emoji: '😴', label: 'Rest' },
  { id: 'nature', emoji: '🌳', label: 'Nature' },
  { id: 'food', emoji: '🍽️', label: 'Food' },
  { id: 'music', emoji: '🎵', label: 'Music' },
  { id: 'reading', emoji: '📚', label: 'Reading' },
  { id: 'gaming', emoji: '🎮', label: 'Gaming' },
  { id: 'travel', emoji: '✈️', label: 'Travel' },
];
