import { Spacing, ThemeColors } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createPetCardStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.backgroundElement,
      borderColor: colors.border,
      borderWidth: StyleSheet.hairlineWidth,
      borderRadius: 12,
      padding: Spacing.three,
    },
    name: { color: colors.text, fontSize: 18, fontWeight: "600" },
    details: {
      color: colors.textSecondary,
      fontSize: 14,
      marginTop: Spacing.one,
    },
  });
