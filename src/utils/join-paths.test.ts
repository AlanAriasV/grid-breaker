import type { Route } from 'next';

import { describe, expect, it } from 'vitest';

import { joinPaths } from './join-paths';

describe('joinPaths() path-building utility', () => {
	it('should join basic segments and prepend a single absolute slash', () => {
		const path1: Route<string> = joinPaths('es', 'sudoku');
		expect(path1).toBe('/es/sudoku');

		const path2: Route<string> = joinPaths('en', 'minesweeper');
		expect(path2).toBe('/en/minesweeper');
	});

	it('should strip leading and trailing slashes from individual segments to prevent duplication', () => {
		const path1: Route<string> = joinPaths('/es/', '/sudoku');
		expect(path1).toBe('/es/sudoku');

		const path2: Route<string> = joinPaths('//en///', '///minesweeper//');
		expect(path2).toBe('/en/minesweeper');
	});

	it('should omit empty segments', () => {
		const path1: Route<string> = joinPaths('es', '', 'sudoku');
		expect(path1).toBe('/es/sudoku');

		const path2: Route<string> = joinPaths('en', 'minesweeper', '');
		expect(path2).toBe('/en/minesweeper');
	});

	it('should return a single root slash when no valid segments are provided', () => {
		const path: Route<string> = joinPaths('', '');
		expect(path).toBe('/');
	});

	it('should append search parameters at the very end of the joined path', () => {
		const path = joinPaths('sudoku', { pathname: 'classic', searchParams: { difficulty: 'easy' } });
		expect(path).toBe('/sudoku/classic?difficulty=easy');
	});

	it('should handle search parameters in the middle of segments safely', () => {
		const path = joinPaths('sudoku', { pathname: 'classic', searchParams: { difficulty: 'easy' } }, 'play');
		expect(path).toBe('/sudoku/classic/play?difficulty=easy');
	});

	it('should allow providing search parameters without a pathname', () => {
		const path = joinPaths('sudoku', 'classic', { searchParams: { difficulty: 'easy', mode: 'normal' } });
		expect(path).toBe('/sudoku/classic?difficulty=easy&mode=normal');
	});
});
