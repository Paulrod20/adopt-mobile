export type Pet = {
    id: string;
    name: string;
    species: 'dog' | 'cat' | 'other';
    breed: string;
    ageYears?: number;
}