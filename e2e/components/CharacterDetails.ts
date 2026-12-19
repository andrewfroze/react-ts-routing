import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

class CharacterDetails {
  constructor(private readonly page: Page) {}

  private characterDetails = (characterName: string) => {
    return this.page.getByRole('region', { name: `Character details for ${characterName}` });
  };

  private closeButton = () => {
    return this.page.getByRole('button', { name: /close details/iu });
  };

  public clickClose = async () => {
    await this.closeButton().click();
  };

  public shouldBeLoaded = async (characterName: string) => {
    await expect(this.characterDetails(characterName)).toBeVisible();
  };

  public shouldNotBeVisible = async (characterName: string) => {
    await expect(this.characterDetails(characterName)).not.toBeVisible();
  };
}

export default CharacterDetails;
