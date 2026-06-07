import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SudokuGameModeSelector } from './sudoku-game-mode-selector';

describe('SudokuGameModeSelector Component', () => {
	it('should render game mode options', () => {
		render(<SudokuGameModeSelector currentParams={{}} />);

		for (const gameMode of ['Classic', 'Killer']) expect(screen.getByText(gameMode)).toBeDefined();
	});

	const gameModeCases = [
		{ id: 'classic', expectedClass: 'border-sky-500/80' },
		{ id: 'killer', expectedClass: 'border-rose-500/80' }
	];

	it.each(gameModeCases)('should apply the correct active styling class to $id game mode', ({ id, expectedClass }) => {
		render(<SudokuGameModeSelector currentParams={{ gameMode: id }} />);

		const activeLink = screen.getByRole('link', { name: new RegExp(id, 'i') });

		expect(activeLink.className).toContain(expectedClass);

		for (const inactiveCase of gameModeCases) {
			if (inactiveCase.id === id) continue;

			const inactiveLink = screen.getByRole('link', { name: new RegExp(inactiveCase.id, 'i') });
			expect(inactiveLink.className).not.toContain(inactiveCase.expectedClass);
		}
	});

	it('should preserve and merge existing query parameters in options hrefs', () => {
		render(<SudokuGameModeSelector currentParams={{ difficulty: 'hard' }} />);

		for (const mode of ['classic', 'killer']) {
			const link = screen.getByRole('link', { name: new RegExp(mode, 'i') });

			expect(link.getAttribute('href')).toBe(`?difficulty=hard&gameMode=${mode}`);
		}
	});
});
