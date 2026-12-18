import { Page, Route } from '@playwright/test';
import {
  mockCharacterByIdApi,
  mockCharactersResponsePage1,
  mockCharactersResponsePage2,
  mockCharactersResponsePageUnknown,
  mockCharactersResponseSearch,
} from './mockData';

export const mockCharactersApi = async (page: Page) => {
  await page.route('https://rickandmortyapi.com/graphql', handler);
  page.waitForRequest('https://rickandmortyapi.com/graphql');
};

const handler = async (route: Route) => {
  const requestDataJson: {
    query: string;
    variables: { page?: number; name?: string; id?: string };
  } = route.request().postDataJSON();
  if (requestDataJson.query.includes('GetCharacters')) {
    if (requestDataJson.variables.name === 'mockSearch') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { characters: mockCharactersResponseSearch } }),
      });
    } else if (requestDataJson.variables.page === 1) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { characters: mockCharactersResponsePage1 } }),
      });
    } else if (requestDataJson.variables.page === 2) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { characters: mockCharactersResponsePage2 } }),
      });
    } else {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { characters: mockCharactersResponsePageUnknown } }),
      });
    }
  } else if (requestDataJson.query.includes('GetCharacterById')) {
    if (requestDataJson.variables.id === '1') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { character: mockCharacterByIdApi } }),
      });
    } else {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { character: null } }),
      });
    }
  } else {
    route.continue();
  }
};
