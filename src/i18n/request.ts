import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
	const requested = await requestLocale;

	const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

	const [common, home, minesweeper, sudoku] = await Promise.all([
		import(`../../i18n/${locale}/common.json`).then((m) => m.default),
		import(`../../i18n/${locale}/home.json`).then((m) => m.default),
		import(`../../i18n/${locale}/minesweeper.json`).then((m) => m.default),
		import(`../../i18n/${locale}/sudoku.json`).then((m) => m.default)
	]);

	return {
		locale,
		messages: {
			common,
			home,
			minesweeper,
			sudoku
		}
	};
});
