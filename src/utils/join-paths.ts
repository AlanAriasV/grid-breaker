import type { Route } from 'next';

type Segments = [string, ...string[]];

export function joinPaths<T extends string>(...segments: Segments): Route<T> {
	const cleanedSegments = segments.map((segment) => segment.replace(/^\/+|\/+$/g, '')).filter(Boolean);

	return ('/' + cleanedSegments.join('/')) as Route<T>;
}
