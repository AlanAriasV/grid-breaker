import { getTranslations } from 'next-intl/server';

import { MinesweeperCard } from '@/features/minesweeper';
import { SudokuCard } from '@/features/sudoku';

export default async function Page() {
	const t = await getTranslations();

	return (
		<main className="flex-1 flex flex-col items-center justify-center p-10 gap-y-16">
			{/* Title & Subtitle Section */}
			<section className="flex flex-col items-center gap-y-4 font-bold text-center uppercase">
				<h1 className="font-space-grotesk text-6xl md:text-9xl text-[#00d4ff] drop-shadow-[0_0_10px_#00d4ff] tracking-widest">
					{t('common.title')}
				</h1>

				<h2 className="text-xl font-jetbrains-mono text-zinc-400">{t('home.subtitle')}</h2>
			</section>
			{/* Game Selector Section */}
			<section className="flex flex-col max-w-3xl w-full gap-y-6">
				<h3 className="text-2xl text-center font-bold font-space-grotesk uppercase tracking-wider text-[#00d4ff]/80">
					{t('home.gameSelector.title')}
				</h3>
				<div className="flex flex-col md:flex-row gap-8 w-full justify-center">
					{/* Sudoku Card */}

					<SudokuCard />

					{/* Minesweeper Card */}

					<MinesweeperCard />
				</div>
			</section>
		</main>
	);
}
