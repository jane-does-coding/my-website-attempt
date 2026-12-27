"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const SEEN = "museum"; // set once somebody picks the museum, until they close the tab

const seen = () => {
	try {
		return sessionStorage.getItem(SEEN) !== null;
	} catch {
		return false; // storage is blocked
	}
};

const Choice = ({ picture, name, text }: { picture: number; name: string; text: string }) => (
	<>
		<Image
			src={`/art/choice-${picture}.webp`}
			alt=""
			width={432}
			height={288}
			unoptimized
			className="h-auto w-28 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:w-full sm:max-w-60"
		/>
		<span className="flex flex-col items-start gap-1 sm:items-center">
			<span className="inked inked-on font-title pb-2 text-[23px] leading-none text-wine sm:text-[27px]">
				{name}
			</span>
			<span className="text-[16px] leading-snug text-pretty sm:text-[17px]">{text}</span>
		</span>
	</>
);

/** Asks, on the way in, whether to walk the museum or just read a plain page. */
const Welcome = () => {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current!;
		// a link to a place in the museum goes straight there
		if (location.hash || seen()) return;
		dialog.showModal();
		dialog.focus({ preventScroll: true });
		return () => dialog.close();
	}, []);

	const enter = () => {
		try {
			sessionStorage.setItem(SEEN, "1");
		} catch {}
		ref.current!.close();
	};

	const choice =
		"group flex cursor-pointer items-center gap-4 text-left sm:flex-1 sm:flex-col sm:text-center";

	return (
		<dialog
			ref={ref}
			tabIndex={-1}
			aria-labelledby="welcome"
			onCancel={(e) => {
				e.preventDefault();
				enter();
			}}
			// the arrow keys walk the doll, but not behind this
			onKeyDown={(e) => e.stopPropagation()}
			className="welcome m-auto max-h-[calc(100svh-1.5rem)] w-[min(44rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto bg-transparent px-6 py-7 text-umber outline-none sm:px-12 sm:py-10"
		>
			<h2 id="welcome" className="font-title text-center text-[32px] leading-none text-balance sm:text-[42px]">
				How would you like to visit?
			</h2>
			<div className="mt-7 flex flex-col gap-7 sm:mt-8 sm:flex-row sm:gap-10">
				<button type="button" onClick={enter} className={choice}>
					<Choice
						picture={0}
						name="The museum experience"
						text="Walk a little doll through a garden and a museum of my work."
					/>
				</button>
				<Link href="/simple" className={choice}>
					<Choice
						picture={1}
						name="Just the simple site"
						text="Everything about me and my work on one plain page."
					/>
				</Link>
			</div>
		</dialog>
	);
};

export default Welcome;
