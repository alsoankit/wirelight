import { expect, type Page, test } from "@playwright/test";

// The first visit, as a new player, on the production build (gameplay/onboarding.md): the landing,
// the boot screen and its briefing with the path, switching on the message view, the tour, the Prologue won by pressing Send, then on into
// Floor 1 and its first room won by walking to kitchen's room and reading its plate. A reload then
// goes on from there: Continue opens the next room on the path (ONB-20).

/** Takes whatever waits on screen: spoken lines, discovery cards. */
async function tidy(page: Page) {
  for (let i = 0; i < 12; i++) {
    if (await page.locator(".lines").isVisible()) await page.locator(".lines button").click();
    else if (await page.locator(".discovery").isVisible())
      await page.locator(".discovery .panel-actions button:not(.quiet)").click();
    else return;
  }
}

test("a first visit reaches Floor 1 and wins its first room", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));

  // CI has no GPU: software drawing is slow, so it plays on the simplest graphics (the tier the game's
  // own auto quality would settle on there), drawn at 40% of the screen's resolution (time grows with
  // the pixels), at most 6 frames a second (each drawn frame takes about half a second there, and
  // clicks wait for a button to hold still over two frames). The game logic under test is the same.
  await page.goto(process.env.CI ? "/?tier=simple&scale=0.4&fps=6" : "/");
  await page
    .getByRole("button", { name: /Enter the palace/ })
    .first()
    .click();

  // The boot screen's briefing (0130): who you are, what to do, and how much you know. The suggested
  // answer goes in (after a moment: the briefing ignores presses as it appears).
  const path = page.locator(".briefing .path-options button").first();
  await expect(path).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(500);
  await path.click();

  // Switching on: the robot's own lines, then the tour. Not "while a line shows": between one line and
  // the next nothing shows for a moment, and a slow machine can land in that gap.
  await expect(page.locator(".lines")).toBeVisible({ timeout: 60_000 });
  const card = page.locator(".tour-card");
  await expect(async () => {
    if (await page.locator(".lines").isVisible()) await page.locator(".lines button").click();
    await expect(card).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 120_000 });
  // However many tour cards there are (three since 0114): Next until the tour is gone.
  for (let i = 0; i < 10 && (await card.isVisible()); i++)
    await page.locator(".tour-card .panel-actions button:not(.quiet)").click();
  await tidy(page);

  // The Prologue: Send, and the answer comes back.
  await page.locator(".send").click();
  await expect(page.locator(".debrief")).toBeVisible({ timeout: 90_000 });
  await page.locator(".debrief .panel-actions button").last().click();

  // 1.1: walk to kitchen's room and read its plate.
  await expect(page.locator(".room-title")).toHaveText("First Contact");
  await tidy(page);
  await page.getByRole("button", { name: /kitchen's room/ }).click();
  await tidy(page);
  await page.locator(".plate-open").first().click();
  await expect(page.locator(".debrief")).toBeVisible({ timeout: 90_000 });

  // Back later: the game goes on with the next room, with nothing from the first visit again.
  await page.reload();
  await page
    .getByRole("button", { name: /Continue/ })
    .first()
    .click();
  await expect(page.locator(".room-title")).toHaveText("Unplugged", { timeout: 60_000 });
  await expect(page.locator(".path-choice, .tour-card")).toHaveCount(0);

  expect(errors).toEqual([]);
});
