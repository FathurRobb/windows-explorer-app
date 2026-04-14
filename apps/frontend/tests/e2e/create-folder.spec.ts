import { test, expect } from "@playwright/test";

test("create a new folder", async ({ page }) => {
  // Mock the API responses
  await page.route("**/api/v1/folders/root", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        message: "Folders fetched successfully",
        data: [],
        meta: null,
      }),
    });
  });

  await page.route("**/api/v1/folders", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          message: "Folder created successfully",
          data: {
            id: 1,
            name: "Test Folder",
            parentId: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          meta: null,
        }),
      });
    } else {
      await route.continue();
    }
  });

  await page.goto("/");
  // Wait for the page to load and the button to be visible
  await expect(page.locator("text=➕ New Folder")).toBeVisible();
  // Click the new folder button
  await page.click("text=➕ New Folder");

  // Mock the prompt or handle it
  page.on("dialog", async (dialog) => {
    await dialog.accept("Test Folder");
  });

  // Wait for the folder to appear
  await expect(page.locator("text=📁 Test Folder")).toBeVisible();
});
