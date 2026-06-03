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
});
