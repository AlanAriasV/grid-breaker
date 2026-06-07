export const SudokuClassicGridPreview = () => {
	return (
		<div className="grid grid-cols-3 grid-rows-3 w-32 h-32 border border-zinc-700/60 rounded-md bg-zinc-950/40 overflow-hidden select-none">
			{/* Cell 1: Initial Number */}
			<div className="border border-zinc-800/80 flex items-center justify-center text-zinc-100 font-medium text-lg">
				5
			</div>

			{/* Cell 2: Notes */}
			<div className="border border-zinc-800/80 p-1 grid grid-cols-3 grid-rows-3 gap-0.5 text-[8px] text-center font-mono leading-none text-zinc-600 font-bold">
				<span>1</span>
				<span />
				<span>3</span>
				<span />
				<span />
				<span />
				<span />
				<span />
				<span>9</span>
			</div>

			{/* Cell 3: Empty */}
			<div className="border border-zinc-800/80" />

			{/* Cell 4: Empty */}
			<div className="border border-zinc-800/80" />

			{/* Cell 5: Active Cell Selected */}
			<div className="border border-sky-500 bg-sky-950/20 flex items-center justify-center text-sky-400 font-bold text-xl drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]">
				7
			</div>

			{/* Cell 6: Initial Number */}
			<div className="border border-zinc-800/80 flex items-center justify-center text-zinc-100 font-medium text-lg">
				2
			</div>

			{/* Cell 7: Notes */}
			<div className="border border-zinc-800/80 p-1 grid grid-cols-3 grid-rows-3 gap-0.5 text-[8px] text-center font-mono leading-none text-zinc-600 font-bold">
				<span />
				<span />
				<span />
				<span />
				<span>5</span>
				<span />
				<span>7</span>
				<span />
				<span />
			</div>

			{/* Cell 8: Number entered by user */}
			<div className="border border-zinc-800/80 flex items-center justify-center text-sky-400 font-bold text-lg">9</div>

			{/* Cell 9: Empty */}
			<div className="border border-zinc-800/80" />
		</div>
	);
};
