import { expect, Locator, Page } from "@playwright/test";
import { TopBar } from "../page-components/TopBar";

export class MenuPage {
  readonly page: Page;
  readonly topBar: TopBar;
  readonly checkoutTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.topBar = new TopBar(page);
    this.checkoutTotal = page.locator("[data-test=checkout]");
  }

  async goto() {
    await this.page.goto("/");
  }

  async verifyMenuPageIsOpen() {
    await expect(this.page).toHaveTitle(/Coffee cart/i);
    await expect(this.checkoutTotal).toBeVisible();
  }

  async verifyMenuPageElementsOnStart() {
    await Promise.all([
      expect(this.page).toHaveTitle(/Coffee cart/i),
      expect(this.page.locator('[data-test="checkout"]')).toBeVisible(),
      expect(this.page.locator('[data-test="checkout"]')).toContainText(
        "Total: $0.00",
      ),
    ]);
  }
}
