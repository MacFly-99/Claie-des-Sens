import { test, expect } from "@playwright/test";

test("Page d'accueil : vérifie le titre et la navigation vers 'Mots de la Présidente'", async ({
  page,
}) => {
  // 1. Aller sur la page d'accueil
  await page.goto("/");

  // 2. Vérifier que le titre principal est visible (mis à jour avec le contenu de la capture)
  await expect(
    page.getByRole("heading", { name: /l'espace claie des sens/i }),
  ).toBeVisible();

  // Optionnel : vérifier la présence du sous-titre
  await expect(
    page.getByText(/passer de guérir son histoire à créer son existence/i),
  ).toBeVisible();

  // 3. Cliquer sur le bouton "Mots de la Présidente"
  // .first() est utilisé car le lien existe dans le menu et dans les boutons du hero
  await page
    .getByRole("link", { name: /mots de la présidente/i })
    .first()
    .click();

  // 4. Vérifier que l'URL a changé (sans espaces ni accents)
  await expect(page).toHaveURL(/mots-de-la-presidente/);

  // 5. Vérifier que la page a le bon contenu
  await expect(
    page.getByRole("heading", { name: /mots de la présidente/i }),
  ).toBeVisible();
});
