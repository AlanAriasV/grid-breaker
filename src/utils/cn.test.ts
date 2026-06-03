import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn() utility helper', () => {
	it('should merge multiple space-separated string classes', () => {
		const classes = cn('text-red-500', 'font-bold');
		expect(classes).toBe('text-red-500 font-bold');
	});

	it('should conditionally include or exclude classes based on boolean expressions', () => {
		const isPrimary = true;
		const isDisabled = false;

		const classes = cn(
			'text-base',
			isPrimary && 'bg-blue-500 text-white',
			isDisabled && 'opacity-50 pointer-events-none'
		);

		expect(classes).toBe('text-base bg-blue-500 text-white');
	});

	it('should resolve Tailwind CSS conflicts by prioritizing the last defined class', () => {
		const classes = cn('px-2 bg-red-500', 'px-4');
		expect(classes).toBe('bg-red-500 px-4');
	});

	it('should ignore falsy inputs like undefined, null, false, and empty strings', () => {
		const classes = cn('flex', null, undefined, false, '', 'items-center');
		expect(classes).toBe('flex items-center');
	});

	it('should support array and object syntax for complex conditional mappings', () => {
		const classes = cn(['flex', 'gap-2'], {
			'bg-green-500': true,
			'text-black': false
		});
		expect(classes).toBe('flex gap-2 bg-green-500');
	});
});
