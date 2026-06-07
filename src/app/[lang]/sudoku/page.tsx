import { Route } from 'next'; // TODO: Remove this when update joinPaths function
import Link from 'next/link';

import { SudokuDifficultySelector, SudokuGameModeSelector } from '@/features/sudoku';
import { cn } from '@/utils';

const gameModeThemeStyles = {
	classic: {
		from: 'from-sky-400',
		glow: '56, 189, 248' // sky-400
	},
	killer: {
		from: 'from-rose-400',
		glow: '244, 63, 94' // rose-500
	}
};

const difficultyThemeStyles = {
	easy: {
		to: 'to-emerald-500',
		glow: '16, 185, 129' // emerald-500
	},
	medium: {
		to: 'to-blue-500',
		glow: '59, 130, 246' // blue-500
	},
	hard: {
		to: 'to-orange-500',
		glow: '249, 115, 22' // orange-500
	},
	expert: {
		to: 'to-red-500',
		glow: '239, 68, 68' // red-500
	}
};

interface SudokuPageProps {
	params: Promise<{ lang: string }>;
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SudokuPage({ params, searchParams }: SudokuPageProps) {
	const { lang } = await params;
	const currentParams = await searchParams;

	const { difficulty, gameMode } = currentParams;

	const modeStyle = gameMode ? gameModeThemeStyles[gameMode as keyof typeof gameModeThemeStyles] : null;
	const diffStyle = difficulty ? difficultyThemeStyles[difficulty as keyof typeof difficultyThemeStyles] : null;

	return (
		<main className="md:max-w-5xl flex-1 w-full py-6 max-md:px-6 flex flex-col gap-8">
			<section>
				<div className="flex gap-2 items-center">
					<span className="w-7 h-0.5 bg-[#a8e8ff]" />
					<h1 className="font-jetbrains-mono text-xl tracking-widest font-bold uppercase text-[#a8e8ff]">New Game</h1>
				</div>
				<p className="font-jetbrains-mono tracking-wider text-zinc-400/80 mt-1.5">
					Personalize your{' '}
					<span className="font-semibold text-[#a8e8ff] drop-shadow-[0_0_8px_rgba(168,232,255,0.4)]">Sudoku</span>{' '}
					experience
				</p>
			</section>

			<SudokuGameModeSelector currentParams={currentParams} />

			<SudokuDifficultySelector currentParams={currentParams} />

			{difficulty && gameMode && modeStyle && diffStyle && (
				<div className="flex justify-center animate-fade-in">
					<Link
						href={`/${lang}/sudoku/${gameMode}?difficulty=${difficulty}` as Route} // TODO: Update joinPaths to receive query params and use here
						style={
							{
								'--shadow-gm': `rgba(${modeStyle.glow}, 0.25)`,
								'--shadow-diff': `rgba(${diffStyle.glow}, 0.25)`,
								'--hover-shadow-gm': `rgba(${modeStyle.glow}, 0.45)`,
								'--hover-shadow-diff': `rgba(${diffStyle.glow}, 0.45)`
							} as React.CSSProperties
						}
						className={cn(
							'px-10 py-3.5 bg-linear-to-r text-zinc-950 font-bold text-sm uppercase tracking-widest rounded-xl transition-all hover:scale-[1.03] active:scale-95 font-jetbrains-mono',
							modeStyle.from,
							diffStyle.to,
							'shadow-[0_4px_20px_var(--shadow-gm),0_4px_20px_var(--shadow-diff)]',
							'hover:shadow-[0_8px_30px_var(--hover-shadow-gm),0_8px_30px_var(--hover-shadow-diff)]'
						)}
					>
						Start Game
					</Link>
				</div>
			)}
		</main>
	);
}
