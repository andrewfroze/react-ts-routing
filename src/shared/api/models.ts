export interface CharacterLocationPreview {
  id: string | null;
  name: string | null;
  type: string | null;
}

export interface EpisodePreview {
  id: string;
  name: string;
  episode: string;
}

export interface CharacterCard {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  location: CharacterLocationPreview | null;
  episode: EpisodePreview[];
}

export interface LocationDetails {
  id: string | null;
  name: string | null;
  type: string | null;
  dimension: string | null;
}

export interface EpisodeDetails {
  id: string;
  name: string;
  episode: string;
}

export interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
  origin: LocationDetails | null;
  location: LocationDetails | null;
  episode: EpisodeDetails[];
}

export interface CharactersResponse {
  info: {
    count: number | null;
    pages: number | null;
    next: number | null;
    prev: number | null;
  };
  results: CharacterCard[];
}
