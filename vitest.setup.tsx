/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';

import { vi } from 'vitest';

import common from './i18n/en/common.json';
import home from './i18n/en/home.json';
import minesweeper from './i18n/en/minesweeper.json';
import sudoku from './i18n/en/sudoku.json';

const messages: Record<string, any> = {
	common,
	home,
	minesweeper,
	sudoku
};

const getKeyValue = (obj: any, path: string) => path.split('.').reduce((acc, part) => acc?.[part], obj);

function formatRichText(text: string, values?: Record<string, any>): React.ReactNode {
	if (!values) return text;

	const tagRegex = /<(\w+)>(.*?)<\/\1>/g;
	const parts: React.ReactNode[] = [];
	let lastIndex = 0;
	let match;

	while ((match = tagRegex.exec(text)) !== null) {
		const before = text.slice(lastIndex, match.index);
		if (before) parts.push(before);

		const tagName = match[1];
		const content = match[2];
		const renderer = values[tagName];

		if (typeof renderer === 'function') {
			parts.push(React.createElement(React.Fragment, { key: match.index }, renderer(content)));
		} else {
			parts.push(match[0]);
		}

		lastIndex = tagRegex.lastIndex;
	}

	const after = text.slice(lastIndex);
	if (after) parts.push(after);

	return parts.length > 0 ? parts : text;
}

function createTranslateFn(namespace?: string) {
	const fn = (key: string) => {
		const fullPath = namespace ? `${namespace}.${key}` : key;
		return getKeyValue(messages, fullPath) || key;
	};

	fn.rich = (key: string, values?: Record<string, any>) => {
		const translation = fn(key);
		if (typeof translation !== 'string') return translation;
		return formatRichText(translation, values);
	};

	fn.markup = fn;
	fn.raw = fn;

	return fn;
}

const mockUsePathname = vi.fn(() => '/');

vi.mock('@/i18n', () => ({
	Link: ({ href, children, ...props }: any) => (
		<a href={href} {...props}>
			{children}
		</a>
	),
	usePathname: mockUsePathname
}));

vi.mock('next-intl', () => ({
	useTranslations: (namespace?: string) => createTranslateFn(namespace)
}));

vi.mock('next-intl/server', () => ({
	getTranslations: async (namespace?: string) => createTranslateFn(namespace)
}));
