import { expect, test } from "@playwright/test";

test("the home page opens the combined map and colours it", async ({
	page,
}) => {
	await page.goto("/");
	await expect(page).toHaveURL(/\/combined$/);
	await expect(
		page.getByRole("heading", { name: "CountyXplorer" }),
	).toBeVisible();
	await expect(page.locator('path[data-fips="06037"]')).not.toHaveAttribute(
		"fill",
		"#e4e4e7",
	);
});

test("picking a county shows its details and lives in the URL", async ({
	page,
}) => {
	await page.goto("/combined");
	const picker = page.getByRole("combobox", { name: "Find a county" });
	await expect(picker).toBeEnabled();
	await picker.fill("los angeles");
	await page.getByRole("option", { name: /Los Angeles County/ }).click();
	await expect(page).toHaveURL(/county=6037/);
	await expect(
		page.getByRole("heading", { name: "Los Angeles County" }),
	).toBeVisible();
});

test("switching layers keeps the filters", async ({ page }) => {
	await page.goto("/combined?age_target=30");
	await page.getByRole("link", { name: "Politics" }).click();
	await expect(page).toHaveURL(/\/politics\?age_target=30/);
	await expect(page.getByText("Republican", { exact: true })).toBeVisible();
});

test("a bad URL falls back to defaults", async ({ page }) => {
	await page.goto("/nowhere?population_weight=99");
	await expect(page).toHaveURL(/\/combined$/);
});
