import Link from 'next/link';

import { IoChevronForwardSharp } from 'react-icons/io5';

import { SudokuClassicGridPreview, SudokuKillerGridPreview, type SudokuGameMode } from '@/features/sudoku';
import { cn, joinSearchParams } from '@/utils';

type DifficultyTheme = {
	color: string;
	hover: string;
	active: string;
	badge: string;
	bar: string;
};

const gameModeThemes: { [key in SudokuGameMode]: DifficultyTheme } = {
	classic: {
		color: 'text-sky-400',
		hover: 'hover:border-sky-500/40 hover:shadow-[0_0_25px_rgba(56,189,248,0.12)]',
		active: 'border-sky-500/80 bg-sky-950/10 shadow-[0_0_30px_rgba(56,189,248,0.2)]',
		badge: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
		bar: 'bg-sky-500'
	},
	killer: {
		color: 'text-rose-500',
		hover: 'hover:border-rose-500/40 hover:shadow-[0_0_25px_rgba(244,63,94,0.12)]',
		active: 'border-rose-500/80 bg-rose-950/10 shadow-[0_0_30px_rgba(244,63,94,0.2)]',
		badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
		bar: 'bg-rose-500'
	}
};

interface SudokuGameModeOption {
	id: SudokuGameMode;
	label: string;
	description: string;
	children: React.ReactNode;
}

const gameModes: SudokuGameModeOption[] = [
	{
		id: 'classic',
		label: 'Classic',
		description: 'Traditional 9x9 grid',
		children: <SudokuClassicGridPreview />
	},
	{
		id: 'killer',
		label: 'Killer',
		description: '9x9 grid with cages that sum to a target value',
		children: <SudokuKillerGridPreview />
	}
];

interface SudokuGameModeSelectorProps {
	currentParams: Record<string, string | string[] | undefined>;
}

export const SudokuGameModeSelector = ({ currentParams }: SudokuGameModeSelectorProps) => {
	const activeMode = currentParams['gameMode'] as string | undefined;

	return (
		<div className="flex flex-col gap-4">
			{/* Selector header */}
			<section className="flex max-md:flex-col mb-2 gap-2 font-jetbrains-mono">
				<div className="flex flex-1 gap-4 items-center">
					<IoChevronForwardSharp className="text-[#a8e8ff]" />
					<span className="text-lg uppercase">Game Mode</span>
				</div>
				<span className="text-zinc-400/80">Choose your way to play</span>
			</section>

			<section className="grid grid-cols-2 md:max-w-[50%] gap-4 font-jetbrains-mono">
				{gameModes.map(({ id, label, description, children }) => {
					const isActive: boolean = activeMode === id;

					const theme = gameModeThemes[id];

					return (
						<Link
							href={`?${joinSearchParams(currentParams, { gameMode: id })}`}
							key={id}
							className={cn(
								'relative overflow-hidden flex flex-col justify-between text-left p-6 rounded-lg bg-zinc-950/20 border border-zinc-800/80 backdrop-blur-md transition-all hover:scale-[1.02] gap-6',
								theme.hover,
								isActive ? theme.active : 'border-zinc-800/80'
							)}
						>
							<div className="flex flex-col">
								{/* Active accent top bar */}
								<div
									className={cn(
										'absolute top-0 left-0 w-full h-[3px] transition-transform origin-left',
										isActive ? 'scale-x-100' : 'scale-x-0',
										theme.bar
									)}
								/>

								{/* GameMode title */}
								<span className={cn('text-lg font-bold tracking-wider mb-1', isActive ? theme.color : 'text-zinc-200')}>
									{label}
								</span>

								{/* Description */}
								<span className="text-xs text-zinc-500 leading-relaxed">{description}</span>
							</div>
							<div className="flex justify-center items-center">{children}</div>
						</Link>
					);
				})}
			</section>
		</div>
	);
};
