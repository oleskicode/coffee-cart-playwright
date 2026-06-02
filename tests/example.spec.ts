import { test, expect } from "@playwright/test";
import { MenuPage } from "../pages/MenuPage";

test("Clean state - has title and initial elements", async ({ page }) => {
  const menuPage = new MenuPage(page);

  // Open Menu Page
  await menuPage.goto();

  // Expect a title "to contain" a substring.
  await menuPage.verifyMenuPageElementsOnStart();
});
