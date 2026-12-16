import { useMemo } from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { createPetCardStyles } from '@/styles/petCardStyles';
import { Pet } from '@/types/pet';

type Props = {
  pet: Pet;
  onPress: (pet: Pet) => void;
};

export function PetCard({ pet, onPress }: Props) {
  const colors = useTheme();
  const styles = useMemo(() => createPetCardStyles(colors), [colors]);

  return (
    <Pressable
      onPress={() => onPress(pet)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Text style={styles.name}>{pet.name}</Text>
      <Text style={styles.details}>
        {pet.breed} · {pet.species} · {pet.ageYears} yr
      </Text>
    </Pressable>
  );
}