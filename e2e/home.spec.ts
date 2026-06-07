import { test, expect } from '@playwright/test';

test.describe('Home Page E2E Tests', () => {
	test('should render the home page successfully and display the game cards', async ({ page }) => {
		await page.goto('/en');

		await expect(page).toHaveTitle(/Grid Breaker/i);

		const logo = page.getByRole('link', { name: /grid breaker/i });
		await expect(logo).toBeHidden();

		const sudokuCard = page.getByRole('heading', { name: /sudoku/i });
		await expect(sudokuCard).toBeVisible();

		const minesweeperCard = page.getByRole('heading', { name: /minesweeper/i });
		await expect(minesweeperCard).toBeVisible();

		await sudokuCard.click();
		await expect(page).toHaveURL('/en/sudoku');
	});
});
