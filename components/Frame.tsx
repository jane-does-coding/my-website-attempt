import { art } from "@/components/place";

/**
 * A painted frame round whatever it is put in. The painting shows an opening of
 * w by h with m of frame around it.
 */
const Frame = ({ name, w, h, m }: { name: string; w: number; h: number; m: number }) => (
	<span
		aria-hidden
		className="pointer-events-none absolute bg-size-[100%_100%] drop-shadow-[0.15em_0.25em_0.2em_rgb(70_45_40/.3)]"
		style={{
			inset: `${(-m / h) * 100}% ${(-m / w) * 100}%`,
			backgroundImage: art(name),
		}}
	/>
);

export default Frame;
