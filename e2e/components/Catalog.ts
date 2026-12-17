import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

class Catalog {
  constructor(private readonly page: Page) {}

  private characterCard = (characterName: string) =>
    this.page.getByRole('article', { name: `Character card for ${characterName}` });

  public async clickCharacterCard(characterName: string) {
    await this.characterCard(characterName).click();
  }

  public searchForCharacter = async (query: string) => {
    await this.page.getByRole('searchbox', { name: /search characters/iu }).fill(query);
  };

  public getCharactersNames = () => {
    return this.page.getByRole('heading', { name: /character name/iu }).allTextContents();
  };

  public catalogShouldBeLoaded = async () => {
    await expect(this.page.getByRole('region', { name: /character catalog/iu })).toBeVisible();
  };

  public catalogPageShouldBeLoaded = async (pageNumber: number) => {
    await expect(this.page.getByRole('region', { name: /character catalog/iu })).toBeVisible();
    expect(this.page.url()).toMatch(`/?page=${pageNumber}`);
  };
}

export default Catalog;
