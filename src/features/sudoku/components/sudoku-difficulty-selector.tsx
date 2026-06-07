'use client';

import Link from 'next/link';

import { IoChevronForwardSharp, IoHeart, IoBulb, IoPencil } from 'react-icons/io5';

import type { SudokuDifficulty } from '@/features/sudoku';
import { cn, joinSearchParams } from '@/utils';

type DifficultyTheme = {
	color: string;
	hover: string;
	active: string;
	badge: string;
	bar: string;
};

const difficultyThemes: { [key in SudokuDifficulty]: DifficultyTheme } = {
	easy: {
		color: 'text-emerald-400',
		hover: 'hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.12)]',
		active: 'border-emerald-500/80 bg-emerald-950/10 shadow-[0_0_30px_rgba(16,185,129,0.2)]',
		badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
		bar: 'bg-emerald-500'
	},
	medium: {
		color: 'text-sky-400',
		hover: 'hover:border-sky-500/40 hover:shadow-[0_0_25px_rgba(56,189,248,0.12)]',
		active: 'border-sky-500/80 bg-sky-950/10 shadow-[0_0_30px_rgba(56,189,248,0.2)]',
		badge: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
		bar: 'bg-sky-500'
	},
	hard: {
		color: 'text-amber-500',
		hover: 'hover:border-amber-500/40 hover:shadow-[0_0_25px_rgba(245,158,11,0.12)]',
		active: 'border-amber-500/80 bg-amber-950/10 shadow-[0_0_30px_rgba(245,158,11,0.2)]',
		badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
		bar: 'bg-amber-500'
	},
	expert: {
		color: 'text-rose-500',
		hover: 'hover:border-rose-500/40 hover:shadow-[0_0_25px_rgba(244,63,94,0.12)]',
		active: 'border-rose-500/80 bg-rose-950/10 shadow-[0_0_30px_rgba(244,63,94,0.2)]',
		badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
		bar: 'bg-rose-500'
	}
};

interface SudokuDifficultyOption {
	id: SudokuDifficulty;
	label: string;
	description: string;
	lives: number;
	hints: number;
	notes: boolean;
}

const difficulties: SudokuDifficultyOption[] = [
	{
		id: 'easy',
		label: 'Easy',
		description: 'Perfect for beginners',
		lives: 5,
		hints: 3,
		notes: true
	},
	{
		id: 'medium',
		label: 'Medium',
		description: 'A good challenge for most players',
		lives: 3,
		hints: 2,
		notes: true
	},
	{
		id: 'hard',
		label: 'Hard',
		description: 'For experienced players',
		lives: 1,
		hints: 1,
		notes: true
	},
	{
		id: 'expert',
		label: 'Expert',
		description: 'For true Sudoku masters',
		lives: 0,
		hints: 0,
		notes: false
	}
];

interface SudokuDifficultySelectorProps {
	currentParams: Record<string, string | string[] | undefined>;
}

export const SudokuDifficultySelector = ({ currentParams }: SudokuDifficultySelectorProps) => {
	const activeDifficulty = currentParams['difficulty'] as string | undefined;

	return (
		<div className="flex flex-col gap-4">
			{/* Selector header */}
			<section className="flex max-md:flex-col mb-2 gap-2 font-jetbrains-mono">
				<div className="flex flex-1 gap-4 items-center">
					<IoChevronForwardSharp className="text-[#a8e8ff]" />
					<span className="text-lg uppercase">Difficulty</span>
				</div>
				<span className="text-zinc-400/80">Select the level of complexity</span>
			</section>

			{/* Buttons Grid */}
			<section className="grid grid-cols-2 md:grid-cols-4 gap-4 font-jetbrains-mono">
				{difficulties.map(({ id, label, description, hints, lives, notes }) => {
					const isActive: boolean = activeDifficulty === id;

					const theme = difficultyThemes[id];

					return (
						<Link
							href={`?${joinSearchParams(currentParams, { difficulty: id })}`}
							key={id}
							className={cn(
								'relative overflow-hidden flex flex-col text-left p-6 rounded-lg bg-zinc-950/20 border border-zinc-800/80 backdrop-blur-md transition-all hover:scale-[1.02] cursor-pointer',
								theme.hover,
								isActive ? theme.active : 'border-zinc-800/80'
							)}
						>
							{/* Active accent top bar */}
							<div
								className={cn(
									'absolute top-0 left-0 w-full h-[3px] transition-transform origin-left',
									isActive ? 'scale-x-100' : 'scale-x-0',
									theme.bar
								)}
							/>

							{/* Difficulty title */}
							<span className={cn('text-lg font-bold tracking-wider mb-1', isActive ? theme.color : 'text-zinc-200')}>
								{label}
							</span>

							{/* Description */}
							<span className="text-xs text-zinc-500 mb-6 leading-relaxed">{description}</span>

							{/* Game parameters row */}
							<div className="flex flex-col gap-2 mt-auto w-full">
								{/* Lives */}
								<div
									className={cn(
										'flex items-center justify-between px-2.5 py-1 rounded-md border text-[10px] uppercase tracking-wider',
										isActive ? theme.badge : 'bg-zinc-900/10 border-zinc-800/50 text-zinc-500'
									)}
								>
									<span className="flex items-center gap-1.5">
										<IoHeart className={'text-rose-500'} />
										<span>Lives</span>
									</span>
									<span className="font-bold">{lives > 0 ? lives : '0'}</span>
								</div>

								{/* Hints */}
								<div
									className={cn(
										'flex items-center justify-between px-2.5 py-1 rounded-md border text-[10px] uppercase tracking-wider',
										isActive ? theme.badge : 'bg-zinc-900/10 border-zinc-800/50 text-zinc-500'
									)}
								>
									<span className="flex items-center gap-1.5">
										<IoBulb className="text-amber-400" />
										<span>Hints</span>
									</span>
									<span className="font-bold">{hints > 0 ? hints : '0'}</span>
								</div>

								{/* Notes */}
								<div
									className={cn(
										'flex items-center justify-between px-2.5 py-1 rounded-md border text-[10px] uppercase tracking-wider',
										isActive
											? notes
												? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
												: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
											: 'bg-zinc-900/10 border-zinc-800/50 text-zinc-500'
									)}
								>
									<span className="flex items-center gap-1.5">
										<IoPencil className={notes ? 'text-emerald-400' : 'text-zinc-500'} />
										<span>Notes</span>
									</span>
									<span className="font-bold">{notes ? 'ON' : 'OFF'}</span>
								</div>
							</div>
						</Link>
					);
				})}
			</section>
		</div>
	);
};
