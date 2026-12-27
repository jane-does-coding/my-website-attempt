import { art, u } from "@/components/place";

/** The boards, as painted in /art/signpost.webp: the middle of the words, and how they tilt. */
const BOARDS = [
	{ text: "About me", href: "#about", x: 245, y: 147, tilt: 0.8 },
	{ text: "Projects", href: "#projects", x: 390, y: 279, tilt: -0.4 },
	{ text: "Events", href: "#events", x: 388, y: 410, tilt: -0.4 },
];

/** Stands on the street and says what is to the left and what is to the right. */
const Signpost = ({ left }: { left: number }) => (
	<nav
		aria-label="Which way to go"
		className="absolute bg-size-[100%_100%]"
		style={{ left: u(left), bottom: u(-5), width: u(21), height: u(25.2), backgroundImage: art("signpost") }}
	>
		{BOARDS.map(({ text, href, x, y, tilt }) => (
			<a
				key={href}
				href={href}
				className="font-title absolute flex h-[17%] w-[56%] -translate-1/2 items-center justify-center text-[max(12px,calc(var(--u)*2.5))] leading-none whitespace-nowrap text-umber hover:text-wine"
				style={{ left: `${(x / 640) * 100}%`, top: `${(y / 768) * 100}%`, rotate: `${tilt}deg` }}
			>
				<span className="inked pb-[0.15em]">{text}</span>
			</a>
		))}
	</nav>
);

export default Signpost;
