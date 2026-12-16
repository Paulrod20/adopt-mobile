import { StyleSheet } from 'react-native';
import { Spacing, ThemeColors } from '@/constants/theme';

export const createPetDetailStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background, padding: Spacing.four },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    name: { color: colors.text, fontSize: 28, fontWeight: '700' },
    meta: { color: colors.textSecondary, fontSize: 16, marginTop: Spacing.two },
    message: { color: colors.textSecondary, fontSize: 16 },
  });