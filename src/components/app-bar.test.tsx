import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import AppBar from './app-bar';

let mockPathname = '/en';

vi.mock('next/navigation', () => ({
	usePathname: () => mockPathname
}));

describe('AppBar component', () => {
	it('should render the brand logo correctly with the current locale link', () => {
		mockPathname = '/es';
		render(<AppBar />);

		const logoLink: HTMLElement = screen.getByRole('link', { name: /grid breaker/i });

		expect(logoLink).not.toBeNull();
		expect(logoLink.getAttribute('href')).toBe('/es');
	});

	it('should hide the header on the home landing page (empty sub-paths)', () => {
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');

		expect(header.classList.contains('-translate-y-16')).toBeTruthy();
	});

	it('should render correctly on Sudoku page, showing other games but hiding its own link', () => {
		mockPathname = '/en/sudoku';
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');
		expect(header.classList.contains('-translate-y-16')).toBeFalsy();

		const sudokuLink: HTMLElement | null = screen.queryByRole('link', { name: /go to sudoku/i });
		expect(sudokuLink).toBeNull();

		const minesweeperLink: HTMLElement | null = screen.queryByRole('link', { name: /go to minesweeper/i });
		expect(minesweeperLink).not.toBeNull();
	});

	it('should render correctly on Minesweeper page, showing other games but hiding its own link', () => {
		mockPathname = '/en/minesweeper';
		render(<AppBar />);

		const header: HTMLElement = screen.getByRole('banner');
		expect(header.classList.contains('-top-16')).toBeFalsy();

		const minesweeperLink: HTMLElement | null = screen.queryByRole('link', { name: /go to minesweeper/i });
		expect(minesweeperLink).toBeNull();

		const sudokuLink: HTMLElement | null = screen.queryByRole('link', { name: /go to sudoku/i });
		expect(sudokuLink).not.toBeNull();
	});

	// TODO: Add tests for leaderboard page
	// TODO: Add tests for user menu
});
