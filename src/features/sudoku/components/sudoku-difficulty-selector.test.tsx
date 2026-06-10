import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SudokuDifficultySelector } from './sudoku-difficulty-selector';

describe('SudokuDifficultySelector Component', () => {
	it('should render all four difficulty options', async () => {
		render(await SudokuDifficultySelector({ currentParams: {} }));

		for (const difficulty of ['Easy', 'Medium', 'Hard', 'Expert']) expect(screen.getByText(difficulty)).toBeDefined();
	});

	const difficultyCases = [
		{ id: 'easy', expectedClass: 'border-emerald-500/80' },
		{ id: 'medium', expectedClass: 'border-sky-500/80' },
		{ id: 'hard', expectedClass: 'border-amber-500/80' },
		{ id: 'expert', expectedClass: 'border-rose-500/80' }
	];

	it.each(difficultyCases)(
		'should apply the correct active styling class to $id difficulty',
		async ({ id, expectedClass }) => {
			render(await SudokuDifficultySelector({ currentParams: { difficulty: id } }));

			const activeLink = screen.getByRole('link', { name: new RegExp(id, 'i') });

			expect(activeLink.className).toContain(expectedClass);

			for (const inactiveCase of difficultyCases) {
				if (inactiveCase.id === id) continue;

				const inactiveLink = screen.getByRole('link', { name: new RegExp(inactiveCase.id, 'i') });

				expect(inactiveLink.className).not.toContain(inactiveCase.expectedClass);
			}
		}
	);
	it('should preserve and merge existing query parameters', async () => {
		render(await SudokuDifficultySelector({ currentParams: { gameMode: 'killer' } }));

		for (const difficulty of ['easy', 'medium', 'hard', 'expert']) {
			const link = screen.getByRole('link', { name: new RegExp(difficulty, 'i') });

			expect(link.getAttribute('href')).toBe(`?difficulty=${difficulty}&gameMode=killer`);
		}
	});
});
