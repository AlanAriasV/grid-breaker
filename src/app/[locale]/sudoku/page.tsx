import { getTranslations } from 'next-intl/server';

import { SudokuDifficultySelector, SudokuGameModeSelector } from '@/features/sudoku';
import { Link } from '@/i18n';

export default async function SudokuPage({ searchParams }: PageProps<'/[locale]/sudoku'>) {
	const t = await getTranslations('sudoku.newGame');

	const currentParams = await searchParams;

	const { difficulty, gameMode } = currentParams;

	return (
		<main className="md:max-w-5xl flex-1 w-full py-6 max-md:px-6 flex flex-col gap-10">
			<section>
				<div className="flex gap-2 items-center">
					<span className="w-7 h-0.5 bg-[#a8e8ff]" />
					<h1 className="font-jetbrains-mono text-xl tracking-widest font-bold uppercase text-[#a8e8ff]">
						{t('title')}
					</h1>
				</div>
				<p className="font-jetbrains-mono tracking-wider text-zinc-400/80 mt-1.5">
					{t.rich('subtitle', {
						gameName: (chunk) => (
							<span className="font-semibold text-[#a8e8ff] drop-shadow-[0_0_8px_rgba(168,232,255,0.4)]">{chunk}</span>
						)
					})}
				</p>
			</section>

			<SudokuGameModeSelector currentParams={currentParams} />

			<SudokuDifficultySelector currentParams={currentParams} />

			{difficulty && gameMode && (
				<div className="flex justify-center animate-fade-in">
					<Link
						href={`/sudoku/${gameMode}?difficulty=${difficulty}`}
						className="px-10 py-3.5 bg-linear-to-r from-[#a8e8ff] to-[#00d4ff] text-zinc-950 font-bold text-sm uppercase tracking-widest rounded-xl transition-all hover:scale-[1.03] active:scale-95 font-jetbrains-mono shadow-[0_4px_20px_rgba(0,212,255,0.25)] hover:shadow-[0_8px_30px_rgba(0,212,255,0.45)]"
					>
						{t('startGame')}
					</Link>
				</div>
			)}
		</main>
	);
}
