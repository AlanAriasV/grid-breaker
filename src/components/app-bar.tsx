'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn, joinPath } from '@/utils';

const navButtons: {
	id: string;
	href: string;
	label: string;
}[] = [
	{
		id: 'minesweeper',
		href: '/minesweeper',
		label: 'Go to Minesweeper'
	},
	{
		id: 'sudoku',
		href: '/sudoku',
		label: 'Go to Sudoku'
	},
	{
		id: 'leaderboard',
		href: '/leaderboard',
		label: 'Leaderboard'
	}
];

export default function AppBar() {
	const [_, lang, ...pathnames] = usePathname().split('/');

	const isSudokuPage = pathnames.includes('sudoku');
	const isMinesweeperPage = pathnames.includes('minesweeper');

	const visibleButtons = navButtons.filter(({ id }) => {
		if (id === 'sudoku' && isSudokuPage) return false;

		if (id === 'minesweeper' && isMinesweeperPage) return false;

		return true;
	});

	return (
		<header
			className={cn(
				'absolute top-0 left-0 right-0 flex items-center bg-[#0A0A0A] h-16 shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-[top]',
				{
					'-top-16': pathnames.length === 0
				}
			)}
		>
			{/* Logo */}
			<span className="flex-1 text-center uppercase font-space-grotesk font-bold text-[#00d4ff] text-xl tracking-wider">
				<Link href={`/${lang}`}>Grid Breaker</Link>
			</span>

			{/* Nav Buttons */}
			<nav className="flex-6">
				<ul className="flex justify-center gap-4 tracking-wider uppercase font-bold font-jetbrains-mono">
					{visibleButtons.map(({ id, href, label }) => (
						<li key={id}>
							<Link
								href={joinPath(lang, href)}
								className={cn(
									'relative transition-colors pb-1',
									'after:bg-[#00d4ff] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:transition-transform after:scale-x-0 after:origin-center',
									'hover:text-[#00d4ff] hover:after:scale-x-100'
								)}
							>
								{label}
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
