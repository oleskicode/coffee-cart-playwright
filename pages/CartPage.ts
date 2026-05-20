import { Page } from "@playwright/test";
import { TopBar } from "../page-components/TopBar";

export class CartPage {
  readonly page: Page;
  readonly topBar: TopBar;

  constructor(page: Page) {
    this.page = page;
    this.topBar = new TopBar(page);
  }

  async open() {
    await this.topBar.goToCart();
  }
}
