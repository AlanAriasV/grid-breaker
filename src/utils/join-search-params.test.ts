import { describe, expect, it } from 'vitest';

import { joinSearchParams } from './join-search-params';

describe('joinSearchParams() query parameter utility', () => {
	it('should initialize with string query parameters and apply updates', () => {
		const result = joinSearchParams('gameMode=classic', { difficulty: 'hard' });
		expect(result).toBe('difficulty=hard&gameMode=classic');
	});

	it('should handle URLSearchParams as input', () => {
		const current = new URLSearchParams('gameMode=classic');
		const result = joinSearchParams(current, { difficulty: 'hard' });
		expect(result).toBe('difficulty=hard&gameMode=classic');
	});

	it('should handle Record<string, string | string[]> as input', () => {
		const current = { gameMode: 'classic', tags: ['daily', 'logic'] };
		const result = joinSearchParams(current, { difficulty: 'hard' });
		expect(result).toBe('difficulty=hard&gameMode=classic&tags=daily&tags=logic');
	});

	it('should remove keys if updated value is null, undefined, or empty string ""', () => {
		const current = { gameMode: 'classic', difficulty: 'hard' };
		const result = joinSearchParams(current, { gameMode: null, difficulty: '' });
		expect(result).toBe('');
	});

	it('should overwrite single values with new array values', () => {
		const current = { tags: 'daily' };
		const result = joinSearchParams(current, { tags: ['logic', 'math'] });
		expect(result).toBe('tags=logic&tags=math');
	});

	it('should sort parameters alphabetically', () => {
		const current = { zKey: 'last', aKey: 'first' };
		const result = joinSearchParams(current, { mKey: 'middle' });
		expect(result).toBe('aKey=first&mKey=middle&zKey=last');
	});
});
