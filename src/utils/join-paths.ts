import type { Route } from 'next';

import { joinSearchParams } from '@/utils/join-search-params';

type Segment<T extends string> =
	| T
	| {
			pathname?: T;
			searchParams: Record<string, string | string[] | null | undefined>;
	  };

export function joinPaths<T extends string>(...segments: [Segment<T>, ...Segment<T>[]]): Route<T> {
	const cleanedPaths: string[] = [];
	let mergedParams: Record<string, any> = {}; /* eslint-disable-line @typescript-eslint/no-explicit-any */

	for (const segment of segments) {
		if (typeof segment === 'string') {
			const cleaned = segment.replace(/^\/+|\/+$/g, '');

			if (cleaned) cleanedPaths.push(cleaned);
		} else {
			if (segment.pathname) {
				const cleaned = segment.pathname.replace(/^\/+|\/+$/g, '');

				if (cleaned) cleanedPaths.push(cleaned);
			}
			if (segment.searchParams) {
				mergedParams = { ...mergedParams, ...segment.searchParams };
			}
		}
	}

	const joinedPathname = '/' + cleanedPaths.join('/');
	const searchString = joinSearchParams({}, mergedParams);

	return `${joinedPathname}${searchString ? `?${searchString}` : ''}` as Route<T>;
}
