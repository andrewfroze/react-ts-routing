import { expect, Page } from '@playwright/test';

class NotFoundPage {
  private readonly unknownRoute: string = '/unknown-route';

  constructor(private readonly page: Page) {}

  private homeLink = () => this.page.getByRole('link', { name: /home/iu });

  public async open() {
    await this.page.goto(`/react-ts-routing/routing${this.unknownRoute}`);
  }

  public async clickHome() {
    await this.homeLink().click();
  }

  public async shouldBeVisible() {
    await expect(this.page.getByRole('heading', { name: /404/iu })).toBeVisible();
  }

  public urlIsCorrect() {
    expect(this.page.url()).toMatch(`/react-ts-routing/routing${this.unknownRoute}`);
  }
}

export default NotFoundPage;
