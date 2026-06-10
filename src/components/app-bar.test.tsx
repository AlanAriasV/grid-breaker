import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { usePathname } from '@/i18n';
import AppBar from './app-bar';

describe('AppBar component', () => {
	it('should render the brand logo correctly with the current locale link', () => {
		render(<AppBar />);

		const logoLink: HTMLElement = screen.getByRole('link', { name: /grid breaker/i });

		expect(logoLink).not.toBeNull();
		expect(logoLink.getAttribute('href')).toBe('/');
	});

	it('should hide the header on the home landing page (empty sub-paths)', () => {
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');

		expect(header.classList).toContain('-translate-y-16');
	});

	it('should render correctly on Sudoku page, showing other games but hiding its own link', () => {
		vi.mocked(usePathname).mockReturnValue('/sudoku');
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');

		expect(header.classList).not.toContain('-translate-y-16');

		const sudokuLink: HTMLElement | null = screen.queryByRole('link', { name: /play sudoku/i });
		expect(sudokuLink).toBeNull();

		const minesweeperLink: HTMLElement | null = screen.queryByRole('link', { name: /play minesweeper/i });
		expect(minesweeperLink).not.toBeNull();
	});

	it('should render correctly on Minesweeper page, showing other games but hiding its own link', () => {
		vi.mocked(usePathname).mockReturnValue('/minesweeper');
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');
		expect(header.classList).not.toContain('-top-16');

		const minesweeperLink: HTMLElement | null = screen.queryByRole('link', { name: /play minesweeper/i });
		expect(minesweeperLink).toBeNull();

		const sudokuLink: HTMLElement | null = screen.queryByRole('link', { name: /play sudoku/i });
		expect(sudokuLink).not.toBeNull();
	});

	it('should render correctly on Leaderboard page, showing all game links and the leaderboard link itself', () => {
		vi.mocked(usePathname).mockReturnValue('/leaderboard');
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');
		expect(header.classList).not.toContain('-translate-y-16');

		const sudokuLink = screen.queryByRole('link', { name: /play sudoku/i });
		expect(sudokuLink).not.toBeNull();

		const minesweeperLink = screen.queryByRole('link', { name: /play minesweeper/i });
		expect(minesweeperLink).not.toBeNull();

		const leaderboardLink = screen.queryByRole('link', { name: /leaderboard/i });
		expect(leaderboardLink).not.toBeNull();
	});

	// TODO: Add tests for user menu
});
