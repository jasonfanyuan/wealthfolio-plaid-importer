import { expect, test } from "./fixtures";

test("reconnect scrolls up to the link to open", async ({ page, addon }) => {
  await addon.open();
  await addon.saveKeys();
  await addon.connect();
  await page.setViewportSize({ width: 1400, height: 450 });
  const title = addon.frame.getByText("Step 2: Connect an institution");
  await addon.frame.getByRole("button", { name: "Add", exact: true }).scrollIntoViewIfNeeded();
  await expect(title).not.toBeInViewport();
  await addon.frame.getByRole("button", { name: "Reconnect", exact: true }).click();
  await expect(addon.frame.getByRole("button", { name: "Copy link" })).toBeInViewport({ ratio: 1, timeout: 2500 });
});
