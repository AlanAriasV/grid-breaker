import type { Route } from 'next';

export function joinPath<T extends string>(...segments: string[]): Route<T> {
	const cleanedSegments = segments.map((segment) => segment.replace(/^\/|\/$/g, '')).filter(Boolean);

	return ('/' + cleanedSegments.join('/')) as Route<T>;
}
