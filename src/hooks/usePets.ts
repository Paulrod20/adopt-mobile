import { useEffect, useState } from 'react';
import { getPets } from '@/services/petService';
import { Pet } from '@/types/pet';

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false; // cleanup flag: ignore results after unmount

    getPets()
      .then((data) => !isCancelled && setPets(data))
      .catch(() => !isCancelled && setError('Could not load pets.'))
      .finally(() => !isCancelled && setIsLoading(false));

    return () => {
      isCancelled = true;
    };
  }, []);

  return { pets, isLoading, error };
}