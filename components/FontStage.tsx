"use client";

import { useEffect, useState } from "react";
import { FONTS } from "@/app/fonts";

const KEYS = [..."abcdefghijklmnopqrstuvwxyz0123456789"];

/** One character, drawn by all four handmade fonts at once. */
const FontStage = ({ className = "" }: { className?: string }) => {
	const [picked, setPicked] = useState<string | null>(null);
	const [upper, setUpper] = useState(false);
	const [tick, setTick] = useState(0);
	const [hand, setHand] = useState(0);

	// spells a word by itself until you press something
	const glyph = picked ?? "Jane"[tick % 4];

	useEffect(() => {
		if (picked || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const id = setInterval(() => setTick((t) => t + 1), 900);
		return () => clearInterval(id);
	}, [picked]);

	useEffect(() => {
		const key = (e: KeyboardEvent) => {
			if (e.metaKey || e.ctrlKey || e.altKey || !/^[a-z0-9]$/i.test(e.key)) return;
			setPicked(e.key);
			if (/[a-z]/i.test(e.key)) setUpper(e.key !== e.key.toLowerCase());
		};
		addEventListener("keydown", key);
		return () => removeEventListener("keydown", key);
	}, []);

	const cased = (k: string) => (upper ? k.toUpperCase() : k);

	return (
		<section id="fonts" className={`flex flex-col ${className}`}>
			<div className="flex flex-col justify-between gap-2 px-4 pt-4 md:flex-row md:px-6">
				<h2 className="text-[clamp(20px,2vw,32px)] leading-[1.15] tracking-[-0.02em]">
					Fonts I&apos;ve made
				</h2>
				<p className="text-[14px] text-soft">Pick a letter to see it in all four</p>
			</div>
			<div className="my-auto grid grid-cols-2 gap-y-8 px-4 py-8 md:grid-cols-4 md:px-6">
				{FONTS.map(({ name, font }, i) => (
					<div
						key={name}
						onPointerEnter={() => setHand(i)}
						className={`${font.className} flex flex-col items-center px-2 text-center`}
					>
						<p
							aria-hidden
							className="grid h-[0.95em] place-items-center text-[min(52vw,32svh)] leading-none md:text-[min(30vw,60svh)]"
						>
							{glyph}
						</p>
						<h3 className="mt-4 text-[clamp(26px,2.6vw,44px)] leading-none">
							{name}
						</h3>
						<p className="mt-3 max-w-[20ch] text-[clamp(17px,1.5vw,25px)] leading-tight">
							The quick brown fox jumps over the lazy dog
						</p>
					</div>
				))}
			</div>

			<div className="sticky bottom-0 bg-paper px-4 pt-2 pb-4 md:px-6 md:pb-6">
				<div
					className={`${FONTS[hand].font.className} flex overflow-x-auto text-[clamp(24px,2vw,32px)] leading-none`}
				>
					<button
						type="button"
						aria-pressed={upper}
						aria-label="Capital letters"
						onClick={() => {
							setUpper(!upper);
							setPicked(upper ? glyph.toLowerCase() : glyph.toUpperCase());
						}}
						className="h-11 min-w-14 flex-[2] rounded-sm hover:bg-white aria-pressed:bg-ink aria-pressed:text-paper"
					>
						Aa
					</button>
					{KEYS.map((k) => (
						<button
							key={k}
							type="button"
							aria-pressed={picked === cased(k)}
							onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(cased(k))}
							onClick={() => setPicked(cased(k))}
							className="h-11 min-w-10 flex-1 rounded-sm lg:min-w-0 hover:bg-white aria-pressed:bg-white"
						>
							{cased(k)}
						</button>
					))}
				</div>
			</div>
		</section>
	);
};

export default FontStage;
