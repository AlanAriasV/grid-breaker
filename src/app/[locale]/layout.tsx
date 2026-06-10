import type { Metadata } from 'next';

import { Geist, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';

import AppBar from '@/components/app-bar';
import { routing } from '@/i18n';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
	variable: '--font-space-grotesk',
	subsets: ['latin']
});

const geist = Geist({
	variable: '--font-geist',
	subsets: ['latin']
});

const jetbrainsMono = JetBrains_Mono({
	variable: '--font-jetbrains-mono',
	subsets: ['latin']
});

export const metadata: Metadata = {
	title: 'Grid Breaker',
	description: 'Play Grid Breaker'
};

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
	const { locale } = await params;

	return (
		<html
			lang={locale}
			className={`${geist.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col grid-pattern items-center">
				<NextIntlClientProvider>
					<AppBar />
					{children}
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
