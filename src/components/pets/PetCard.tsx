import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { createPetCardStyles } from '@/styles/petCardStyles';
import { Pet } from '@/types/pet';

type Props = { pet: Pet };

export function PetCard({ pet }: Props) {
  const colors = useTheme();
  const styles = useMemo(() => createPetCardStyles(colors), [colors]);

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{pet.name}</Text>
      <Text style={styles.details}>
        {pet.breed} · {pet.species} · {pet.ageYears} yr
      </Text>
    </View>
  );
}