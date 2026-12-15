import { StyleSheet } from 'react-native';
import { Spacing, ThemeColors } from '@/constants/theme';

export const createHomeStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    list: { padding: Spacing.three, gap: Spacing.three },
    error: { color: colors.textSecondary, fontSize: 16 },
  });