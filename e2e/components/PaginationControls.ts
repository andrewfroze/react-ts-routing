import type { Page } from '@playwright/test';

class PaginationControls {
  constructor(private readonly page: Page) {}

  private nextButton = () => this.page.getByRole('button', { name: /next page/iu });
  private previousButton = () => this.page.getByRole('button', { name: /previous page/iu });

  async clickNext() {
    await this.nextButton().click();
  }

  async clickPrevious() {
    await this.previousButton().click();
  }
}

export default PaginationControls;
