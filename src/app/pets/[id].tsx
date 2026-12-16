import { useMemo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { usePet } from '@/hooks/usePet';
import { useTheme } from '@/hooks/useTheme';
import { createPetDetailStyles } from '@/styles/petDetailStyles';

export default function PetDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: pet, isLoading, isError } = usePet(id);
  const colors = useTheme();
  const styles = useMemo(() => createPetDetailStyles(colors), [colors]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (isError || !pet) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Could not load this pet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: pet.name }} />
      <Text style={styles.name}>{pet.name}</Text>
      <Text style={styles.meta}>
        {pet.breed} · {pet.species} · {pet.ageYears} yr
      </Text>
    </View>
  );
}