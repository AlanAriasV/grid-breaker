import Link from 'next/link';

import { SudokuClassicGridPreview } from './classic/sudoku-classic-grid-preview';
import { cn, joinPaths } from '@/utils';

interface SudokuCardProps {
	lang: string;
}

export const SudokuCard = ({ lang }: SudokuCardProps) => (
	<Link
		href={joinPaths(lang, 'sudoku')}
		className={cn(
			'flex-1 flex flex-col p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md transition-all',
			'hover:scale-[1.02] hover:border-[#00d4ff]/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]'
		)}
	>
		{/* Mockup Screen (Sudoku Grid) */}
		<div className="w-full aspect-square bg-zinc-950/80 border border-zinc-800/50 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
			{/* Retro Scanning Lines Effect (Background) */}
			<div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent bg-size-[100%_4px] pointer-events-none opacity-20" />

			{/* Sudoku Grid */}
			<SudokuClassicGridPreview />
			{/* <div className="grid grid-cols-3 grid-rows-3 w-32 h-32 border border-cyan-500/30 relative">
				<div className="border border-cyan-500/10 flex items-end text-cyan-500/40 font-jetbrains-mono text-xs p-0.5">
					7
				</div>
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10 flex items-center justify-center">
					<span className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,212,255,0.8)] font-space-grotesk">
						3
					</span>
				</div>
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10" />
				<div className="border border-cyan-500/10 flex text-cyan-500/40 font-jetbrains-mono text-xs p-0.5">1</div>
			</div/}> */}
		</div>
		{/* Game Title */}
		<h4 className="font-space-grotesk text-2xl font-bold text-[#00d4ff] tracking-wider mb-2 text-center group-hover:drop-shadow-[0_0_6px_#00d4ff] transition-all">
			SUDOKU
		</h4>

		{/* Description */}
		<p className="font-geist text-sm text-zinc-400 text-center max-w-[260px] mx-auto leading-relaxed grow">
			Advanced numeric decryption through logic - gate sequences.
		</p>
	</Link>
);
