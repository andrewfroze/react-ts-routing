import type { Page } from '@playwright/test';
import PaginationControls from '../components/PaginationControls';
import Catalog from '../components/Catalog';
import CharacterDetails from '../components/CharacterDetails';

class HomePage {
  public readonly paginationControls: PaginationControls;
  public readonly catalog: Catalog;
  public readonly characterDetails: CharacterDetails;

  constructor(private readonly page: Page) {
    this.paginationControls = new PaginationControls(this.page);
    this.catalog = new Catalog(this.page);
    this.characterDetails = new CharacterDetails(this.page);
  }

  async open() {
    await this.page.goto('/react-ts-routing/routing/');
  }
}

export default HomePage;
