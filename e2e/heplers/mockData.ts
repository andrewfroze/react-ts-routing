import { Character, CharactersResponse } from '../../src/shared/api';

export const mockCharacterByIdApi: Character = {
  id: '1',
  name: 'Character 1',
  status: 'Alive',
  image: 'https://via.placeholder.com/1',
  species: 'Human',
  type: 'Unknown',
  gender: 'Male',
  origin: null,
  location: null,
  episode: [],
};

export const mockCharacterSearchApi: Character = {
  id: '1',
  name: 'Character search',
  status: 'Alive',
  image: 'https://via.placeholder.com/1?text=Search',
  species: 'Human',
  type: 'Unknown',
  gender: 'Male',
  origin: null,
  location: null,
  episode: [],
};

export const mockCharactersPage1: Character[] = [
  mockCharacterByIdApi,
  {
    id: '2',
    name: 'Character 2',
    status: 'Dead',
    image: 'https://via.placeholder.com/2',
    species: 'Human',
    type: 'Unknown',
    gender: 'Male',
    origin: null,
    location: null,
    episode: [],
  },
];

export const mockCharactersPage2: Character[] = [
  {
    id: '3',
    name: 'Character 3',
    status: 'Alive',
    image: 'https://via.placeholder.com/3',
    species: 'Human',
    type: 'Unknown',
    gender: 'Male',
    origin: null,
    location: null,
    episode: [],
  },
  {
    id: '4',
    name: 'Character 4',
    status: 'Dead',
    image: 'https://via.placeholder.com/4',
    species: 'Human',
    type: 'Unknown',
    gender: 'Male',
    origin: null,
    location: null,
    episode: [],
  },
];

export const mockCharactersResponsePage1: CharactersResponse = {
  info: {
    count: 4,
    pages: 2,
    next: 2,
    prev: null,
  },
  results: mockCharactersPage1,
};

export const mockCharactersResponsePage2: CharactersResponse = {
  info: {
    count: 4,
    pages: 2,
    next: null,
    prev: 1,
  },
  results: mockCharactersPage2,
};
export const mockCharactersResponseSearch: CharactersResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [mockCharacterSearchApi],
};

export const mockCharactersResponsePageUnknown: CharactersResponse = {
  info: {
    count: null,
    pages: null,
    next: null,
    prev: null,
  },
  results: [],
};
