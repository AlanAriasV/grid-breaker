// src/features/sudoku/components/killer/sudoku-killer-grid-preview.tsx
'use client';

export const SudokuKillerGridPreview = () => {
	return (
		<div className="relative w-32 h-32 border border-zinc-700/60 rounded-md bg-zinc-950/40 overflow-hidden select-none">
			{/* SVG Lines */}
			<svg
				viewBox="0 0 300 300"
				className="absolute inset-0 w-full h-full pointer-events-none z-20"
				strokeLinejoin="round"
			>
				{/* Cage "15" (Cells 1, 2, and 5) */}
				<path
					d="M 8 8 L 192 8 L 192 192 L 108 192 L 108 92 L 8 92 Z"
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
					strokeDasharray="8 6"
					className="text-amber-500/50"
				/>

				{/* Cage "14" (Cells 6, 8 and 9) */}
				<path
					d="M 208 108 L 292 108 L 292 292 L 108 292 L 108 208 L 208 208 Z"
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
					strokeDasharray="8 6"
					className="text-amber-500/50"
				/>

				{/* Single Cage (Cell 3) */}
				<path
					d="M 208 8 L 292 8 L 292 92 L 208 92 Z"
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
					strokeDasharray="8 6"
					className="text-amber-500/50"
				/>

				{/* Cage ? (Cells 4 and 7) */}
				<path
					d="M -4 108 L 92 108 L 92 292 L -4 292 Z"
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
					strokeDasharray="8 6"
					className="text-amber-500/50"
				/>
			</svg>

			<div className="grid grid-cols-3 grid-rows-3 w-full h-full relative z-10">
				{/* CELL 1: Initial Number */}
				<div className="border border-zinc-800/80 flex items-center justify-center text-zinc-100 font-medium text-lg relative">
					<span className="absolute top-0 left-0 text-[10px] font-mono leading-none text-amber-400 font-bold">16</span>5
				</div>

				{/* CELL 2: Notes */}
				<div className="border border-zinc-800/80 p-2 grid grid-cols-3 grid-rows-3 gap-0.5 text-[8px] text-center font-mono leading-none text-zinc-600 font-bold">
					<span>1</span>
					<span />
					<span>3</span>
					<span />
					<span />
					<span />
					<span />
					<span>8</span>
					<span />
				</div>

				{/* CELL 3: Empty */}
				<div className="relative border border-zinc-800/80">
					<span className="absolute top-0 left-0 text-[10px] font-mono leading-none text-amber-400 font-bold">1</span>
				</div>

				{/* CELL 4: Empty */}
				<div className="border border-zinc-800/80" />

				{/* CELL 5: Active Cell */}
				<div className="border border-sky-500 bg-sky-950/20 flex items-center justify-center text-sky-400 font-bold text-xl drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]">
					7
				</div>

				{/* CELL 6: Initial Number */}
				<div className="border border-zinc-800/80 flex items-center justify-center text-zinc-100 font-medium text-lg relative">
					<span className="absolute top-0 left-0 text-[10px] font-mono leading-none text-amber-400 font-bold">14</span>2
				</div>

				{/* CELL 7: Notes */}
				<div className="border border-zinc-800/80 p-2 grid grid-cols-3 grid-rows-3 gap-0.5 text-[8px] text-center font-mono leading-none text-zinc-600 font-bold">
					<span />
					<span />
					<span />
					<span />
					<span />
					<span>6</span>
					<span />
					<span>8</span>
					<span />
				</div>

				{/* CELL 8: Number Set by User */}
				<div className="border border-zinc-800/80 flex items-center justify-center text-sky-400 font-bold text-lg">
					9
				</div>

				{/* CELL 9: Empty */}
				<div className="border border-zinc-800/80" />
			</div>
		</div>
	);
};
