import { test, expect } from '@playwright/test';

test.describe('Home Page E2E Tests', () => {
	test('should render the home page successfully and display the game cards', async ({ page }) => {
		await page.goto('/');
		await expect(page).toHaveURL('/en');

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

	test('should render the Spanish home page and allow navigating to Spanish sudoku screen', async ({ page }) => {
		await page.goto('/es');
		await expect(page).toHaveURL('/es');
		await expect(page).toHaveTitle(/Grid Breaker/i);

		const subtitle = page.getByRole('heading', { level: 2 });
		await expect(subtitle).toHaveText(/Desafíos retro de lógica y cuadrículas/i);

		const sudokuCard = page.getByRole('heading', { name: /sudoku/i });
		await expect(sudokuCard).toBeVisible();

		const minesweeperCard = page.getByRole('heading', { name: /buscaminas/i });
		await expect(minesweeperCard).toBeVisible();

		await sudokuCard.click();
		await expect(page).toHaveURL('/es/sudoku');
	});
});
