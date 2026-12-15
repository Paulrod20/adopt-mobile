import { Pet } from '@/types/pet';

const MOCK_PETS: Pet[] = [
    { id: '1', name: 'Biscuit', species: 'dog', breed: 'Beagle', ageYears: 3 },
    { id: '2', name: 'Aries', species: 'cat', breed: 'Siamese', ageYears: 2 },
    { id: '3', name: 'Max', species: 'dog', breed: 'Labrador', ageYears: 4 }
];

export async function getPets(): Promise<Pet[]> {
    await new Promise(resolve => setTimeout(resolve, 600)); // Simulate network delay
    return MOCK_PETS;
}
