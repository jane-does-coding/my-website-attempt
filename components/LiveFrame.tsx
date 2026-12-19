"use client";

import { useEffect, useRef, useState } from "react";

export default function LiveFrame({
	src,
	poster,
	alt,
	title,
}: {
	src: string;
	poster: string;
	alt: string;
	title: string;
}) {
	const box = useRef<HTMLDivElement>(null);
	const [live, setLive] = useState(false);
	const [scale, setScale] = useState(1);

	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const size = new ResizeObserver(([entry]) =>
			setScale(entry.contentRect.width / 1440),
		);
		size.observe(el);
		return () => size.disconnect();
	}, []);

	return (
		<div
			ref={box}
			className="group relative aspect-[16/10] overflow-hidden bg-white"
		>
			{live ? (
				<iframe
					src={src}
					title={title}
					className="absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left border-0"
					style={{ transform: `scale(${scale})` }}
				/>
			) : (
				<img
					src={poster}
					alt={alt}
					className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
				/>
			)}
			<div className="absolute right-[1.2vh] top-[1.2vh] flex gap-[0.8vh] ">
				<button
					type="button"
					onClick={() => setLive(!live)}
					className="pill text-[clamp(12px,0.85vw,15px)] font-medium"
				>
					{live ? "Close preview" : "Try it live"}
				</button>
				<a
					href={src}
					target="_blank"
					rel="noreferrer"
					className="pill text-[clamp(12px,0.85vw,15px)] font-medium"
				>
					Open ↗
				</a>
			</div>
		</div>
	);
}
