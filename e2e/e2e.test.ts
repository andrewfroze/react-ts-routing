import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './heplers/mockApi';
import homePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { mockCharacterSearchApi } from './heplers/mockData';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the characters catalog', async ({ page }) => {
  const home = new homePage(page);
  await mockCharactersApi(page);

  await home.open();
  await home.catalog.catalogShouldBeLoaded();
});

test('user can paginate the list', async ({ page }) => {
  const home = new homePage(page);
  await mockCharactersApi(page);

  await home.open();

  await home.paginationControls.clickNext();
  await home.catalog.catalogPageShouldBeLoaded(2);
  const page2CharacterNames = await home.catalog.getCharactersNames();
  expect(page2CharacterNames).toContain('Character 3');
  expect(page2CharacterNames).not.toContain('Character 1');

  await home.paginationControls.clickPrevious();
  await home.catalog.catalogPageShouldBeLoaded(1);
  const page1CharacterNames = await home.catalog.getCharactersNames();
  expect(page1CharacterNames).toContain('Character 1');
  expect(page1CharacterNames).not.toContain('Character 3');
});

test('user can open character details', async ({ page }) => {
  const testCharacterName = 'Character 1';
  const home = new homePage(page);
  await mockCharactersApi(page);

  await home.open();

  await home.catalog.clickCharacterCard(testCharacterName);
  await home.characterDetails.shouldBeLoaded(testCharacterName);

  await home.characterDetails.clickClose();
  await home.characterDetails.shouldNotBeVisible(testCharacterName);

  expect(page.url()).not.toContain('/character/');
});

test('user can search for a character', async ({ page }) => {
  const query = 'mockSearch';
  const home = new homePage(page);
  await mockCharactersApi(page);

  await home.open();

  await home.catalog.searchForCharacter(query);
  await home.catalog.catalogShouldBeLoaded();

  const searchCharacters = await home.catalog.getCharactersNames();

  expect(searchCharacters).toEqual([mockCharacterSearchApi.name]);
});

test('user sees 404 page for unknown route', async ({ page }) => {
  const notFoundPage = new NotFoundPage(page);
  const home = new homePage(page);
  await mockCharactersApi(page);

  await notFoundPage.open();

  await notFoundPage.shouldBeVisible();
  notFoundPage.urlIsCorrect();

  await notFoundPage.clickHome();
  await home.catalog.catalogShouldBeLoaded();
});
