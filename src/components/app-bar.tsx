'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n';
import { cn } from '@/utils';

const navButtons: {
	key: string;
	href: string;
}[] = [
	{
		key: 'minesweeper',
		href: '/minesweeper'
	},
	{
		key: 'sudoku',
		href: '/sudoku'
	},
	{
		key: 'leaderboard',
		href: '/leaderboard'
	}
];

export default function AppBar() {
	const pathname = usePathname();

	const t = useTranslations('common');

	const isHome = pathname === '/';
	const isSudokuPage = pathname.includes('sudoku');
	const isMinesweeperPage = pathname.includes('minesweeper');

	const visibleButtons = navButtons.filter(({ key }) => {
		if (key === 'sudoku' && (isSudokuPage || isHome)) return false;

		if (key === 'minesweeper' && (isMinesweeperPage || isHome)) return false;

		return true;
	});

	return (
		<header
			className={cn(
				'sticky top-0 z-50 flex w-full items-center bg-[#0A0A0A] h-16 shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-[translate_visibility]',
				isHome && '-translate-y-16 invisible'
			)}
		>
			{/* Logo */}
			<span className="flex-1 text-center uppercase font-space-grotesk font-bold text-[#00d4ff] text-xl tracking-wider">
				<Link href="/">{t('title')}</Link>
			</span>

			{/* Nav Buttons */}
			<nav className="flex-6">
				<ul className="flex justify-center gap-7 tracking-wider uppercase font-bold font-jetbrains-mono">
					{visibleButtons.map(({ key, href }) => (
						<li key={key}>
							<Link
								href={href}
								className={cn(
									'relative transition-colors pb-1',
									'after:bg-[#00d4ff] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:transition-transform after:scale-x-0 after:origin-center',
									'hover:text-[#00d4ff] hover:after:scale-x-100'
								)}
							>
								{t(`appBar.nav.${key}`)}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			{/* Settings & User Menu */}
			<div className="flex-1"></div>
		</header>
	);
}
