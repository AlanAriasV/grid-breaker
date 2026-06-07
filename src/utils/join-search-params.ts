type SearchParamValue = string | string[] | null | undefined;

/**
 * Merges current search parameters with updates.
 * If a value in updates is null or undefined, the key is removed.
 * Otherwise, the key is updated with the new value (handling both single string and arrays).
 *
 * @param current - The current query parameters, typically resolved from Page props or useSearchParams()
 * @param updates - The parameter updates to merge
 * @returns A query string starting without '?', e.g. "gameMode=classic&difficulty=hard"
 */
export function joinSearchParams(
	current: Record<string, string | string[] | undefined> | URLSearchParams | string | undefined,
	updates: Record<string, SearchParamValue>
): string {
	let searchParams: URLSearchParams;

	// Initialize URLSearchParams with current values depending on the type
	if (current instanceof URLSearchParams || typeof current === 'string') searchParams = new URLSearchParams(current);
	else if (current) {
		searchParams = new URLSearchParams();
		// Convert Record<string, string | string[] | undefined> to URLSearchParams
		for (const [key, value] of Object.entries(current)) {
			if (!value) continue;

			if (Array.isArray(value)) value.forEach((v) => searchParams.append(key, v));
			else searchParams.set(key, value);
		}
	} else searchParams = new URLSearchParams();

	// Apply updates
	for (const [key, value] of Object.entries(updates)) {
		// Remove parameter if null or undefined
		if (!value) searchParams.delete(key);
		else if (Array.isArray(value)) {
			// Clear existing values for this key before appending new array values
			searchParams.delete(key);
			for (const v of value) searchParams.append(key, v);
		}
		// Update or add the single string value
		else searchParams.set(key, value);
	}

	searchParams.sort();

	return searchParams.toString();
}
