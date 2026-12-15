import { Colors, ThemeColors } from "@/constants/theme";
import { useColorScheme } from "react-native";

export function useTheme(): ThemeColors {
  return useColorScheme() === "dark" ? Colors.dark : Colors.light;
}
