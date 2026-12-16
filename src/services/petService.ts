import { Pet } from '@/types/pet';

const MOCK_PETS: Pet[] = [
    { id: '1', name: 'Biscuit', species: 'dog', breed: 'Beagle', ageYears: 3 },
    { id: '2', name: 'Aries', species: 'cat', breed: 'Siamese', ageYears: 2 },
    { id: '3', name: 'Max', species: 'dog', breed: 'Labrador', ageYears: 4 }
];

const simulateLatency = () => new Promise((resolve) => setTimeout(resolve, 600));

export async function getPets(): Promise<Pet[]> {
    await simulateLatency(); // Simulate network delay
    return MOCK_PETS;
}

export async function getPetById(id: string): Promise<Pet | undefined> {
    await simulateLatency(); // Simulate network delay
    const pet = MOCK_PETS.find((p) => p.id === id);
    if (!pet) throw new Error('Pet not found');
    return pet;
}
