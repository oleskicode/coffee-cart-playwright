import { expect, Locator, Page } from "@playwright/test";

export class TopBar {
  readonly menuLink: Locator;
  readonly cartLink: Locator;
  readonly githubLink: Locator;

  constructor(page: Page) {
    this.menuLink = page.getByRole("link", { name: "Menu page" });
    this.cartLink = page.getByRole("link", { name: "Cart page" });
    this.githubLink = page.getByRole("link", { name: "GitHub page" });
  }

  async goToMenu() {
    await this.menuLink.click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async expectCartCount(count: number) {
    await expect(this.cartLink).toContainText(`(${count})`);
  }
}
