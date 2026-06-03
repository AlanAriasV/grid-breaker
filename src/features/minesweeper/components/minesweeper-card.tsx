import Link from 'next/link';

import { PiFlagPennantFill } from 'react-icons/pi';

import { joinPath } from '@/utils';

interface MinesweeperCardProps {
	lang: string;
}

export const MinesweeperCard = ({ lang }: MinesweeperCardProps) => {
	return (
		<Link
			href={joinPath(lang, 'minesweeper')}
			className="flex-1 flex flex-col p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:border-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]"
		>
			{/* Mockup Screen (Minesweeper Cell) */}
			<div className="w-full aspect-square bg-zinc-950/80 border border-zinc-800/50 rounded-lg flex items-center justify-center relative overflow-hidden mb-6">
				{/* Retro Scanning Lines Effect (Background) */}
				<div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent bg-size-[100%_4px] pointer-events-none opacity-20" />
				{/* Minesweeper */}
				<div className="grid grid-cols-3 grid-rows-3 w-32 h-32 border border-amber-500/30 bg-zinc-950 p-[3px] gap-[3px] rounded-md relative">
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)]" />
					<div className="bg-zinc-950/40 border border-zinc-900/60 rounded-[3px] flex items-center justify-center text-orange-300 font-jetbrains-mono font-extrabold text-base drop-shadow-[0_0_4px_rgba(253,186,116,0.3)]">
						3
					</div>
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)]" />
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)] flex items-center justify-center text-rose-400 text-lg">
						<PiFlagPennantFill />
					</div>
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)]" />
					<div className="bg-zinc-950/40 border border-zinc-900/60 rounded-[3px] flex items-center justify-center text-cyan-400 font-jetbrains-mono font-extrabold text-base drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
						1
					</div>
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)]" />
					<div className="bg-zinc-800 border border-zinc-700/60 rounded-[3px] shadow-[inset_1px_1px_0px_rgba(255,255,255,0.05)]" />
					<div className="bg-zinc-950/40 border border-zinc-900/60 rounded-[3px] flex items-center justify-center text-cyan-400 font-jetbrains-mono font-extrabold text-base drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
						1
					</div>
				</div>
			</div>
			{/* Game Title */}
			<h4 className="font-space-grotesk text-2xl font-bold text-amber-500 tracking-wider mb-2 text-center group-hover:drop-shadow-[0_0_6px_#f59e0b] transition-all">
				MINESWEEPER
			</h4>

			{/* Description */}
			<p className="font-geist text-sm text-zinc-400 text-center max-w-[260px] mx-auto leading-relaxed grow">
				Probability-based field traversal in high-hazard zones.
			</p>
		</Link>
	);
};
