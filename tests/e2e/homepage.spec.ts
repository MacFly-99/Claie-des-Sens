import { test, expect } from "@playwright/test";

test("Page d'accueil : vérifie le titre et la navigation vers 'Découvrir Claie'", async ({
  page,
}) => {
  // 1. Aller sur la page d'accueil
  await page.goto("/");

  // 2. Vérifier que le titre principal est visible
  await expect(
    page.getByRole("heading", { name: /l'univers claie des sens/i }),
  ).toBeVisible();

  // 3. Cliquer sur le bouton "Découvrir Claie"
  await page
    .getByRole("link", { name: /découvrir claie/i })
    .first()
    .click();

  // 4. Vérifier que l'URL a changé et que la page a le bon contenu
  await expect(page).toHaveURL("/decouvrir-claie");
  await expect(
    page.getByRole("heading", { name: /découvrir claie/i }),
  ).toBeVisible();
});
