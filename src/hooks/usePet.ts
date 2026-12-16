import { useQuery } from '@tanstack/react-query';
import { getPetById } from '@/services/petService';

export function usePet(id: string) {
  return useQuery({ queryKey: ['pets', id], queryFn: () => getPetById(id) });
}