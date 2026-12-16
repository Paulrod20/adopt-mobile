import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PetCard } from '@/components/pets/PetCard';
import { usePets } from '@/hooks/usePets';
import { useTheme } from '@/hooks/useTheme';
import { createHomeStyles } from '@/styles/homeStyles';

export default function HomeScreen() {
  const { data: pets, isLoading, isError } = usePets();
  const router = useRouter();
  const colors = useTheme();
  const styles = useMemo(() => createHomeStyles(colors), [colors]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Could not load pets.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={pets}
      keyExtractor={(pet) => pet.id}
      renderItem={({ item }) => (
        <PetCard
          pet={item}
          onPress={(pet) => router.push({ pathname: '/pets/[id]', params: { id: pet.id } })}
        />
      )}
    />
  );
}