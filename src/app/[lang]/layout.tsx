import type { Metadata } from 'next';
import { Geist, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import AppBar from '@/components/app-bar';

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

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html className={`${geist.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col grid-pattern items-center">
				<AppBar />
				{children}
			</body>
		</html>
	);
}
