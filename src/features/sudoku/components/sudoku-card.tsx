import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n';
import { SudokuClassicGridPreview } from '@/features/sudoku/';
import { cn } from '@/utils';

export async function SudokuCard() {
	const t = await getTranslations('sudoku.card');

	return (
		<Link
			href="/sudoku"
			className={cn(
				'flex-1 flex flex-col items-center p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md transition-all',
				'hover:scale-[1.02] hover:border-[#00d4ff]/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]'
			)}
		>
			{/* Mockup Screen (Sudoku Grid) */}
			<div className="w-full aspect-square bg-zinc-950/80 border border-zinc-800/50 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
				{/* Retro Scanning Lines Effect (Background) */}
				<div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent bg-size-[100%_4px] pointer-events-none opacity-20" />

				{/* Sudoku Grid */}
				<SudokuClassicGridPreview />
			</div>
			{/* Game Title */}
			<h4 className="font-space-grotesk text-2xl font-bold text-[#00d4ff] tracking-wider mb-2 text-center group-hover:drop-shadow-[0_0_6px_#00d4ff] transition-all uppercase">
				{t('title')}
			</h4>

			{/* Description */}
			<p className="font-geist text-sm text-zinc-400 text-center max-w-[260px] leading-relaxed grow">
				{t('description')}
			</p>
		</Link>
	);
}
