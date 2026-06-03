import { MinesweeperCard } from '@/features/minesweeper';
import { SudokuCard } from '@/features/sudoku';

interface PageProps {
	params: Promise<{ lang: string }>;
}

export default async function Page({ params }: PageProps) {
	const { lang } = await params;

	return (
		<main className="flex-1 flex flex-col items-center justify-center p-10 gap-y-16 grid-pattern">
			{/* Title & Subtitle Section */}
			<section className="flex flex-col items-center gap-y-4 font-bold text-center uppercase">
				<h1 className="font-space-grotesk text-6xl md:text-9xl text-[#00d4ff] drop-shadow-[0_0_10px_#00d4ff] tracking-widest">
					Grid Breaker
				</h1>

				<h2 className="text-xl font-jetbrains-mono text-zinc-400">A collection of grid-based logic games.</h2>
			</section>
			{/* Game Selector Section */}
			<section className="flex flex-col max-w-3xl w-full gap-y-6">
				<h3 className="text-2xl text-center font-bold font-space-grotesk uppercase tracking-wider text-[#00d4ff]/80">
					Select a game
				</h3>
				<div className="flex flex-col md:flex-row gap-8 w-full justify-center">
					{/* Sudoku Card */}

					<SudokuCard lang={lang} />

					{/* Minesweeper Card */}

					<MinesweeperCard lang={lang} />
				</div>
			</section>
		</main>
	);
}
