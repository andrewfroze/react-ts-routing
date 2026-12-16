import type { Character, CharactersResponse } from './models';

const GRAPHQL_URL = 'https://rickandmortyapi.com/graphql';

interface GraphQLError {
  message: string;
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: GraphQLError[];
}

const graphqlRequest = async <TData, TVariables extends object>(
  query: string,
  variables: TVariables,
  signal?: AbortSignal,
): Promise<TData> => {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }

  const result = (await response.json()) as GraphQLResponse<TData>;

  if (result.errors?.length) {
    throw new Error(result.errors.map((error) => error.message).join('; '));
  }

  if (!result.data) {
    throw new Error('GraphQL response does not contain data');
  }

  return result.data;
};

const GET_CHARACTERS = `
  query GetCharacters($page: Int!, $name: String!) {
    characters(page: $page, filter: { name: $name }) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        species
        type
        gender
        image
        location {
          id
          name
          type
        }
        episode {
          id
          name
          episode
        }
      }
    }
  }
`;

const GET_CHARACTER_BY_ID = `
  query GetCharacterById($id: ID!) {
    character(id: $id) {
      id
      name
      status
      species
      type
      gender
      image

      origin {
        id
        name
        type
        dimension
      }

      location {
        id
        name
        type
        dimension
      }

      episode {
        id
        name
        episode
      }
    }
  }
`;

const charactersApi = {
  getCharacters: async (page = 1, name = '', signal?: AbortSignal): Promise<CharactersResponse> => {
    const data = await graphqlRequest<
      { characters: CharactersResponse | null },
      { page: number; name: string }
    >(GET_CHARACTERS, { page, name }, signal);

    if (!data.characters) {
      throw new Error('GraphQL response does not contain characters');
    }

    return data.characters;
  },

  getCharacterById: async (id: string, signal?: AbortSignal): Promise<Character> => {
    const data = await graphqlRequest<{ character: Character | null }, { id: string }>(
      GET_CHARACTER_BY_ID,
      { id },
      signal,
    );

    if (!data.character) {
      throw new Error(`Character with id "${id}" not found`);
    }

    return data.character;
  },
};

export default charactersApi;
