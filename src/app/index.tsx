import { PetCard } from "@/components/pets/PetCard";
import { usePets } from "@/hooks/usePets";
import { useTheme } from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/homeStyles";
import { useMemo } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function HomeScreen() {
  const { pets, isLoading, error } = usePets();
  const colors = useTheme();
  const styles = useMemo(() => createHomeStyles(colors), [colors]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={pets}
      keyExtractor={(pet) => pet.id}
      renderItem={({ item }) => <PetCard pet={item} />}
    />
  );
}
