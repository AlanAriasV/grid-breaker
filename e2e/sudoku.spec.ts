import { test, expect } from '@playwright/test';

test.describe('Sudoku Setup Flow E2E Tests', () => {
	test('should display selectors, update URL params, and navigate to the game screen', async ({ page }) => {
		await page.goto('/en/sudoku');

		const startGameBtn = page.getByRole('link', { name: /start game/i });
		await expect(startGameBtn).toBeHidden();

		const classicModeBtn = page.getByRole('link', { name: /classic/i });
		await classicModeBtn.click();
		await expect(page).toHaveURL(/.*gameMode=classic/);

		const hardDifficultyBtn = page.getByRole('link', { name: /hard/i });
		await hardDifficultyBtn.click();

		await expect(page).toHaveURL(/.*difficulty=hard&gameMode=classic/);

		await expect(startGameBtn).toBeVisible();

		await startGameBtn.click();
		await expect(page).toHaveURL(/\/en\/sudoku\/classic\?difficulty=hard/); //TODO: Change this for /en/sudoku/classic/[id]
	});

	test('should support the sudoku setup flow in Spanish', async ({ page }) => {
		await page.goto('/es/sudoku');

		const startGameBtn = page.getByRole('link', { name: /comenzar juego/i });
		await expect(startGameBtn).toBeHidden();

		const classicModeBtn = page.getByRole('link', { name: /clásico/i });
		await classicModeBtn.click();
		await expect(page).toHaveURL(/.*gameMode=classic/);

		const hardDifficultyBtn = page.getByRole('link', { name: /difícil/i });
		await hardDifficultyBtn.click();
		await expect(page).toHaveURL(/.*difficulty=hard&gameMode=classic/);

		await expect(startGameBtn).toBeVisible();

		await startGameBtn.click();
		await expect(page).toHaveURL(/\/es\/sudoku\/classic\?difficulty=hard/);
	});
});
