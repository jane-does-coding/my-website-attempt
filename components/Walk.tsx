"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { Item } from "@/app/work";
import Appear from "@/components/Appear";
import Doll, { DOLL_HEIGHT, faceDoll, poseDoll, STRIDE } from "@/components/Doll";
import Garden, { GARDEN, Still } from "@/components/Garden";
import Frame from "@/components/Frame";
import MuseumFront from "@/components/MuseumFront";
import Signpost from "@/components/Signpost";
import Socials from "@/components/Socials";
import { art, at, type At, plus, u } from "@/components/place";

/**
 * A museum with its front wall taken off. Scrolling walks the doll in from the
 * street, through two rooms (projects and events) and up a flight of stairs to an
 * empty gallery, open to the sky. The page opens on the street; scrolling up
 * from there goes left, into the garden. The scenery is painted, in public/art.
 *
 * Things are placed with two lengths: --u, which shrinks so a framed picture
 * always fits the screen, and --l, the width of a wall label, which has to stay
 * readable. A place along the museum is [so many --u, so many --l], counted from
 * the left of the street, so the garden is below 0.
 */

const PACE = 1.6; // px walked per px scrolled
const DOLL = 36; // doll height, in --u
const SPEED = 66; // how fast the arrow keys walk her, in --u per second
const PICTURE = 28;
const BANNER = 24;
const HANG = 23; // bottom of the pictures above the floor
const DROP = 5; // how much lower everything hangs in the events room
const WALL = 5; // thickness of the walls between rooms
const FRONT = 62; // where the building's face starts
const PHOTOS = 58;
const ROPE = 24.5;

// the way upstairs
const RISE = 64; // from one floor to the next
const RUN = 112; // length of the flight
const STEP = 5.6; // depth of one step
const LANDING = 16; // floor before the first step
const BAY = 44; // from one column of the gallery upstairs to the next
const UPSTAIRS = BAY * 5 + 8.8;

type Hung = { item: Item; left: At; width: number };

const plan = (projects: Item[], events: Item[]) => {
	const doors: At[] = [];
	const door = (from: At) => {
		doors.push(from);
		return plus(from, WALL);
	};
	let here = door([FRONT + 122, 0]);

	const projectsAt = here;
	here = plus(here, 72);
	const pictures: Hung[] = projects.map((item) => {
		const width = PICTURE * item.aspect;
		const left = here;
		here = plus(here, width + 30, 1);
		return { item, left, width };
	});

	const eventsAt = (here = door(here));
	here = plus(here, 68);
	const banners: Hung[] = events.map((item) => {
		const width = BANNER * item.aspect;
		const left = here;
		here = plus(here, width + 6 + 8 + PHOTOS + 22, 1);
		return { item, left, width };
	});

	const hallAt = door(here);
	const upstairsAt = plus(hallAt, LANDING + RUN);
	const end = plus(upstairsAt, UPSTAIRS);
	return { doors, projectsAt, pictures, eventsAt, banners, hallAt, upstairsAt, end };
};

const Title = ({ left, colour, children }: { left: At; colour: string; children: React.ReactNode }) => (
	<h2
		className={`font-title absolute w-[calc(var(--u)*48)] text-[calc(var(--u)*9.4)] leading-[0.95] text-balance ${colour}`}
		style={{ left: at(plus(left, 14)), bottom: u(31.5) }}
	>
		{children}
	</h2>
);

/**
 * The card on the wall beside a work. It hangs above the doll's head, and slides
 * down when the ceiling is too low for that.
 */
const Label = ({ item, left, colour, drop = 0 }: { item: Item; left: At; colour: string; drop?: number }) => {
	const facts = item.details?.facts.filter(([name]) =>
		["When", "Where", "Who", "Made", "My role"].includes(name),
	);
	const links = [
		{ text: "GitHub", href: item.github },
		{ text: "Live demo", href: item.demo },
	].filter(({ href }) => href !== undefined);
	return (
		<div
			className="absolute flex w-(--l) flex-col justify-end"
			style={{ left: at(left), bottom: u(12), height: "calc(var(--h) - var(--u) * 16)" }}
		>
		<div
			className="relative flex shrink-0 flex-col gap-2.5 bg-cream p-4 text-[16.5px] leading-snug text-umber shadow-[3px_6px_12px_rgb(60_20_40/.35)]"
		>
			<h3 className={`font-title text-[32px] leading-none ${colour}`}>{item.name}</h3>
			<p className="text-pretty">{item.details?.story[0] ?? item.text}</p>
			{facts && (
				<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
					{facts.map(([name, value]) => (
						<div key={name} className="contents">
							<dt className="text-rust italic">{name}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
			)}
			{item.url && (
				<a
					href={item.url}
					target="_blank"
					rel="noreferrer"
					className={`inked inked-on self-start py-1 font-medium ${colour}`}
				>
					Visit {item.name}
				</a>
			)}
			{links.length > 0 && (
				<div className="font-title absolute top-full left-0 flex gap-3 pt-3.5 text-[20px] leading-tight whitespace-nowrap">
					{links.map(({ text, href }) => (
						<div key={text} className="plaque px-5">
							<a
								href={href || undefined}
								target="_blank"
								rel="noreferrer"
								aria-label={`${item.name}: ${text}`}
								className="inked block py-2.5 hover:text-wine"
							>
								{text}
							</a>
						</div>
					))}
				</div>
			)}
		</div>
		<div className="shrink" style={{ height: u(19.5 - drop) }} />
		</div>
	);
};

/** A brass picture lamp, `lamp` wide; it comes on as the doll walks up. */
const Light = ({ width, top, lamp }: { width: number; top: number; lamp: number }) => {
	return (
		<div
			aria-hidden
			data-light
			className="group pointer-events-none absolute left-1/2 -translate-x-1/2"
			style={{ width: u(width), height: u(top + 22), bottom: u(-20) }}
		>
			<div
				className="absolute inset-0 bg-size-[100%_100%] opacity-0 transition-opacity duration-700 group-data-lit:opacity-100"
				style={{ backgroundImage: art("light-wide") }}
			/>
			<Image
				src="/art/lamp.webp"
				alt=""
				width={720}
				height={190}
				unoptimized
				className="absolute bottom-full left-1/2 h-auto max-w-none -translate-x-1/2 translate-y-[12%]"
				style={{ width: u(lamp) }}
			/>
		</div>
	);
};

const Picture = ({ item, left, width }: Hung) => (
	<div className="absolute" style={{ left: at(left), bottom: u(HANG + 3), width: u(width), height: u(PICTURE) }}>
		<Light width={width * 1.5} top={PICTURE + 4.6} lamp={15} />
		<div data-tilt className="absolute inset-0 origin-[50%_-20%] cursor-pointer">
			<Image
				src={item.src}
				alt={`${item.name} banner`}
				fill
				sizes="(min-width: 768px) 70vh, 80vw"
				draggable={false}
			/>
			<Frame name="frame" w={55.76} h={28} m={4.6} />
			<span
				aria-hidden
				className="absolute top-[109.3%] left-1/2 -translate-1/2 font-title text-[calc(var(--u)*2.3)] leading-none whitespace-nowrap text-umber"
			>
				{item.name}
			</span>
		</div>
	</div>
);

const Canvas = ({ item, left, width }: Hung) => (
	<div className="absolute" style={{ left: at(left), bottom: u(HANG + 5 - DROP), width: u(width), height: u(BANNER) }}>
		<Light width={width * 1.16} top={BANNER + 3.8} lamp={20} />
		<div data-tilt className="absolute inset-0 origin-[50%_-20%] cursor-pointer">
			<Image
				src={item.src}
				alt={`${item.name} banner`}
				fill
				sizes="(min-width: 768px) 100vh, 115vw"
				draggable={false}
				className="border-[calc(var(--u)*1.1)] border-[#fbeccb] bg-[#fbeccb]"
			/>
			<Frame name="frame-banner" w={97.94} h={24} m={2.6} />
		</div>
	</div>
);

// a salon wall: four small frames, none quite level with the next
const SALON = [
	{ x: 0, y: 22.6, w: 29 },
	{ x: 33.8, y: 24.5, w: 23 },
	{ x: 4, y: 2, w: 23 },
	{ x: 31.6, y: 0.5, w: 25 },
];

const Salon = ({ item, left }: { item: Item; left: At }) => (
	<div className="absolute" style={{ left: at(left), bottom: u(HANG - DROP), width: u(PHOTOS), height: u(42) }}>
		{item.details?.photos.map(({ src, alt }, i) => {
			const { x, y, w } = SALON[i % SALON.length];
			return (
				<div
					key={src}
					data-tilt
					className="absolute origin-[50%_-10%] cursor-pointer bg-[#fbeccb] p-[calc(var(--u)*1.6)]"
					style={{ left: u(x), bottom: u(y), width: u(w) }}
				>
					<div className="relative aspect-3/2">
						<Image
							src={src}
							alt={alt}
							fill
							sizes="(min-width: 768px) 30vh, 35vw"
							draggable={false}
							className="object-cover"
						/>
					</div>
					<Frame name={`frame-${(i % 4) + 1}`} w={27} h={19.07} m={1.8} />
				</div>
			);
		})}
	</div>
);

const ROPE_HALF = 0.42; // half the rope's thickness
const RING = [1.24, 3.42]; // the eye of a rope's end, linked through the ring on a post

/**
 * A twisted rope between two posts, pushed sideways by `sway`: its outline, the
 * lines between the strands, the light on them, the shade below, and how the
 * brass ends lie.
 */
const twist = (span: number, sway: number) => {
	const [hook] = RING;
	const run = span - 2 * hook;
	const mid = run / 2 + sway;
	const sag = 8 - Math.abs(sway) * 0.25;
	/** A point t along the rope, `out` across it (-1 top edge, 1 bottom edge). */
	const at = (t: number, out: number) => {
		const x = 2 * t * (1 - t) * mid + t * t * run;
		const y = 2 * t * (1 - t) * sag;
		const dx = 2 * (1 - t) * mid + 2 * t * (run - mid);
		const dy = 2 * (1 - 2 * t) * sag;
		const n = (out * ROPE_HALF) / Math.hypot(dx, dy);
		return [x - dy * n, y + dx * n];
	};
	const p = (t: number, out: number) =>
		at(t, out)
			.map((n) => n.toFixed(2))
			.join(" ");
	const from = 0.075;
	const count = 27;
	const step = (1 - 2 * from) / count;
	const strands = Array.from({ length: count }, (_, i) => from + i * step);

	// each strand bulges a little past the edge
	const top = strands.map((t) => `Q${p(t + step / 2, -1.3)} ${p(t + step, -0.92)}`).join("");
	const bottom = strands
		.map((t) => 1 - t)
		.map((t) => `Q${p(t - step / 2, 1.3)} ${p(t - step, 0.92)}`)
		.join("");
	const lines = strands
		.map((t) => `M${p(t, 0.92)}C${p(t + step * 0.7, 0.75)} ${p(t + step * 0.5, -0.7)} ${p(t + step * 1.2, -0.92)}`)
		.join("");
	const light = strands
		.map((t) => `M${p(t + step * 0.85, 0.05)}Q${p(t + step * 1.05, -0.35)} ${p(t + step * 1.3, -0.6)}`)
		.join("");
	const shade = strands
		.map((t) => `M${p(t + step * 0.3, 0.72)}Q${p(t + step * 0.65, 0.75)} ${p(t + step * 0.95, 0.6)}`)
		.join("");
	const lean = (t: number, x: number) => {
		const [px, py] = at(t, 0);
		return ((Math.atan2(py, Math.abs(px - x)) * 180) / Math.PI).toFixed(1);
	};
	return {
		paths: [`M${p(from, -0.92)}${top}L${p(1 - from, 0.92)}${bottom}z`, shade, light, lines],
		ends: [`rotate(${lean(from + 0.02, 0)})`, `translate(${run.toFixed(2)} 0) scale(-1 1) rotate(${lean(1 - from - 0.02, run)})`],
	};
};

/** Posts and a red rope; the rope swings as the doll goes by. */
const Ropes = ({ left, width }: { left: At; width: number }) => {
	const count = Math.max(1, Math.round(width / ROPE));
	const span = width / count;
	const wash = useId();
	const { paths, ends } = twist(span, 0);
	const strokes = [
		{ fill: `url(#${wash})`, stroke: "#4a3a35", strokeWidth: 0.11 },
		{ stroke: "#520f14", strokeWidth: 0.26, opacity: 0.45 },
		{ stroke: "#f0a07c", strokeWidth: 0.15, opacity: 0.75 },
		{ stroke: "#4a2a28", strokeWidth: 0.08, opacity: 0.85 },
	];
	return (
		<svg
			aria-hidden
			data-ropes={count}
			viewBox={`-2 0 ${width + 4} 16`}
			className="absolute overflow-visible"
			style={{ left: at(plus(left, -2)), bottom: u(-3), width: u(width + 4), height: u(16) }}
		>
			<defs>
				<pattern id={wash} patternUnits="userSpaceOnUse" x={-1} y={-3} width={span + 2} height={12}>
					<image href="/art/velvet.webp" width={span + 2} height={12} preserveAspectRatio="none" />
				</pattern>
			</defs>
			{Array.from({ length: count + 1 }, (_, i) => (
				<image key={i} href="/art/post.webp" x={i * span - 2.8} y={0} width={5.6} height={16} />
			))}
			{Array.from({ length: count }, (_, i) => (
				<g
					key={i}
					data-rope={span}
					transform={`translate(${i * span + RING[0]} ${RING[1]})`}
					fill="none"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					{paths.map((d, k) => (
						<path key={k} d={d} {...strokes[k]} />
					))}
					{ends.map((transform, k) => (
						<g key={k} transform={transform}>
							<image href="/art/rope-end.webp" x={-0.5} y={-0.833} width={2.6} height={1.667} />
						</g>
					))}
				</g>
			))}
			{/* the lower half of each post's ring passes in front of the eye it holds */}
			{Array.from({ length: count * 2 }, (_, i) => {
				const side = i % 2 ? -1 : 1;
				const d = `M${0.366 * side} 0A.366 .366 0 0 ${side > 0 ? 1 : 0} ${-0.1 * side} .352`;
				return (
					<g
						key={i}
						transform={`translate(${Math.ceil(i / 2) * span + 0.8 * side} 3.133)`}
						fill="none"
					>
						<path d={d} stroke="#4a3a35" strokeWidth={0.27} />
						<path d={d} stroke="#c98f45" strokeWidth={0.16} strokeLinecap="round" />
					</g>
				);
			})}
		</svg>
	);
};

const Bench = ({ left }: { left: At }) => (
	<div
		aria-hidden
		className="absolute bg-size-[100%_100%]"
		style={{
			left: at(left),
			bottom: u(-3),
			width: u(34),
			height: u(16.7),
			backgroundImage: art("bench"),
		}}
	/>
);

const across = (from: At, to: At) =>
	`calc(var(--u) * ${to[0] - from[0]} + var(--l) * ${to[1] - from[1]})`;

/** A stretch of ceiling moulding with the roof on top. */
const Ceiling = ({ from, to, up = 0 }: { from: At; to: At; up?: number }) => (
	<div
		aria-hidden
		className="absolute h-[calc(var(--u)*6.8)] border-t-[calc(var(--u)*1.8)] border-[#3a0f1c] bg-size-[calc(var(--u)*150)_calc(var(--u)*5)]"
		style={{
			left: at(from),
			width: across(from, to),
			bottom: `calc(var(--h) + var(--u) * ${up - 5})`,
			backgroundImage: art("cornice"),
		}}
	/>
);

/** The painted wall of one room; it repeats along the room. */
const Room = ({ from, to, wall }: { from: At; to: At; wall: string }) => (
	<div
		aria-hidden
		className="absolute bottom-0 h-(--h) bg-size-[calc(var(--u)*150)_calc(var(--u)*122)] bg-bottom-left"
		style={{ left: at(from), width: across(from, to), backgroundImage: art(wall) }}
	/>
);

const TILE = 150; // how often a painted wall repeats

// boughs outside the windows: place on the wall, size, and seconds per sway
const BOUGHS = [
	{ kind: "a", x: 48, y: 34, size: 38, time: 7.4 },
	{ kind: "b", x: 38, y: 14, size: 34, time: 5.8 },
	{ kind: "b", x: 124, y: 32, size: 36, time: 6.6 },
	{ kind: "a", x: 112, y: 10, size: 36, time: 8.2 },
	{ kind: "a", x: 94, y: 80, size: 38, time: 7 },
];

/**
 * Shadows of leaves in the window light. A shadow is the same wall painted with
 * the light off, seen through a leaf-shaped hole. The hole sways; the wall in it
 * turns back by as much, so it stays put.
 */
const Breeze = ({ from, to, wall }: { from: At; to: At; wall: string }) => (
	<div
		aria-hidden
		className="pointer-events-none absolute bottom-0 h-(--h) overflow-clip"
		style={{ left: at(from), width: across(from, to) }}
	>
		{/* a label is never wider than 72 --u */}
		{Array.from({ length: Math.ceil((to[0] - from[0] + 72 * (to[1] - from[1])) / TILE) }, (_, tile) => (
			<div
				key={tile}
				data-moving
				className="absolute bottom-0 overflow-clip mask-(--light) mask-size-[100%_100%] not-data-live:invisible"
				style={
					{
						left: u(tile * TILE),
						width: u(TILE),
						height: u(122),
						"--light": art("window-light"),
					} as React.CSSProperties
				}
			>
				{/* boughs near the right edge carry on in the next stretch of wall */}
				{[0, -TILE].map((shift) =>
					BOUGHS.filter(({ x, size }) => x + shift + size > 0).map(({ kind, x, y, size, time }) => (
						<div
							key={`${x}${shift}`}
							className="sway absolute origin-top-left overflow-clip mask-(--bough) mask-size-[100%_100%]"
							style={
								{
									left: u(x + shift),
									bottom: u(y),
									width: u(size),
									height: u(size),
									"--bough": art(`branch-${kind}`),
									"--time": `${time}s`,
									"--late": `${-x / 9}s`,
								} as React.CSSProperties
							}
						>
							<div
								className="sway-back absolute bg-size-[calc(var(--u)*150)_calc(var(--u)*122)]"
								style={{
									inset: u(-4),
									transformOrigin: `${u(4)} ${u(4)}`,
									backgroundImage: art(wall),
									backgroundPosition: `${u(4 - x - shift)} ${u(y + size + 4 - 122)}`,
								}}
							/>
						</div>
					)),
				)}
			</div>
		))}
	</div>
);

// flowers and bushes on the street, each painted in layers that sway apart
const PLANTS = [
	{ name: "bed", layers: 3, x: -6, w: 50, h: 19, lean: [0.9, 2.3, 1.7] },
	{ name: "bush", layers: 2, x: 51, w: 22, h: 14, lean: [0.9, 1.9] },
];
// the one at the corner of the building, in front of its outer wall
const CORNER = [{ name: "shrub", layers: 2, x: 163, w: 30, h: 22, lean: [0.7, 1.5] }];

const TREES = [
	{ name: "tree-0", layers: 2, x: 156, y: 20, w: 60, h: 86, lean: [0.4, 0.8] },
	{ name: "tree-1", layers: 2, x: 122, y: 40, w: 56, h: 55, lean: [0.45, 0.95] },
	{ name: "tree-2", layers: 2, x: 55, y: 28, w: 42, h: 50, lean: [0.5, 1] },
	{ name: "tree-low", layers: 2, x: -14, y: 3, w: 86, h: 38, lean: [0.5, 1.1] },
];

type Swaying = {
	name: string;
	layers: number;
	x: number;
	y?: number;
	w: number;
	h: number;
	lean: number[];
};

/** Things that sway in the wind, `slow` seconds to a gust. */
const Leaning = ({ things, slow }: { things: Swaying[]; slow: number }) =>
	things.map(({ name, layers, x, y = -3, w, h, lean }) => (
		<div
			key={name + x}
			aria-hidden
			data-moving
			className="pointer-events-none absolute"
			style={{ left: u(x), bottom: u(y), width: u(w), height: u(h) }}
		>
			{Array.from({ length: layers }, (_, i) => (
				<div
					key={i}
					className="lean absolute inset-0 origin-bottom bg-size-[100%_100%]"
					style={
						{
							backgroundImage: art(`${name}-${i}`),
							"--lean": `${lean[i]}deg`,
							"--time": `${slow + i * 0.9}s`,
							// a gust reaches the plants on the left first
							"--late": `${x / 60 - 6 + i * 0.35}s`,
						} as React.CSSProperties
					}
				/>
			))}
		</div>
	));

// clouds passing over: how high and how wide (% of the height of the window),
// how long one takes to cross, and how far across it is to begin with (0 to 1)
const CLOUDS = [
	{ art: 2, top: 5, width: 62, time: 150, start: 0.62 },
	{ art: 1, top: 17, width: 36, time: 205, start: 0.3 },
	{ art: 0, top: 24, width: 54, time: 130, start: 0.08 },
	{ art: 3, top: 36, width: 27, time: 240, start: 0.5 },
	{ art: 1, top: 9, width: 44, time: 170, start: 0.9 },
	{ art: 2, top: 42, width: 40, time: 215, start: 0.8 },
	{ art: 3, top: 2, width: 30, time: 190, start: 0.16 },
];
const CLOUD_SHAPES = ["840/300", "640/230", "960/280", "520/170"];

const Sky = () => (
	<div
		aria-hidden
		className="absolute inset-0 overflow-clip bg-cover bg-bottom"
		style={{ backgroundImage: art("sky") }}
	>
		{CLOUDS.map(({ art: shape, top, width, time, start }, i) => (
			<div
				key={i}
				className="cloud absolute left-0 bg-size-[100%_100%]"
				style={
					{
						top: `${top}%`,
						width: `${width}svh`,
						aspectRatio: CLOUD_SHAPES[shape],
						backgroundImage: art(`cloud-${shape}`),
						"--time": `${time}s`,
						"--late": `${-start * time}s`,
						transform: `translateX(${start * 100}vw)`,
					} as React.CSSProperties
				}
			/>
		))}
	</div>
);

/** The way in from the street: the end of the building's outer wall. */
const Entrance = ({ left }: { left: At }) => (
	<div aria-hidden className="pointer-events-none absolute bottom-0 h-(--h)" style={{ left: at(left) }}>
		<div
			className="absolute top-0 bg-size-[100%_calc(var(--u)*125)] bg-bottom"
			style={{ left: u(-8), bottom: u(-3), width: u(15), backgroundImage: art("portal") }}
		/>
		<div
			className="absolute bg-size-[100%_100%]"
			style={{
				left: u(-9.5),
				top: u(-4.4),
				width: u(18),
				height: u(11),
				backgroundImage: art("portal-cap"),
			}}
		/>
	</div>
);

// the tops of the trees outside the gallery upstairs
const TREETOPS = [-10, 58, 126, 194].map((x) => ({
	name: "tree-low",
	layers: 2,
	x,
	y: -8,
	w: 86,
	h: 38,
	lean: [0.5, 1.1],
}));

/** The gallery upstairs: a row of arches with nothing in them but the sky. */
const Gallery = ({ left }: { left: At }) => (
	<div
		aria-hidden
		className="pointer-events-none absolute h-(--h)"
		style={{ left: at(left), bottom: u(RISE), width: u(UPSTAIRS) }}
	>
		<div className="absolute inset-0 overflow-clip">
			<Leaning things={TREETOPS} slow={7.4} />
		</div>
		<div
			className="absolute inset-x-0 bg-size-[calc(var(--u)*44)_calc(var(--u)*122)] bg-bottom-left"
			style={{ top: u(39), bottom: u(-3), backgroundImage: art("arcade-1") }}
		/>
		<div
			className="absolute inset-x-0 top-0 bg-size-[calc(var(--u)*44)_100%]"
			style={{ height: u(40), backgroundImage: art("arcade-0") }}
		/>
		{/* plain wall over the end of an arch that would start behind the stairs */}
		<div
			className="absolute left-0 overflow-clip"
			style={{ top: u(14.2), width: u(2.8), height: u(22.6) }}
		>
			<div
				className="absolute h-[calc(var(--u)*40)] w-[calc(var(--u)*44)] bg-size-[100%_100%]"
				style={{ left: u(-3), top: u(-14.2), backgroundImage: art("arcade-0") }}
			/>
		</div>
	</div>
);

type Props = { projects: Item[]; events: Item[]; children: React.ReactNode };

/** The quickest the doll steps, in radians of its stride a second. */
const BRISK = 7.5;

const Walk = ({ projects, events, children }: Props) => {
	const wrapRef = useRef<HTMLDivElement>(null);
	const homeRef = useRef<HTMLSpanElement>(null);
	const worldRef = useRef<HTMLDivElement>(null);
	const groundRef = useRef<HTMLDivElement>(null);
	const floorRef = useRef<HTMLDivElement>(null);
	const frontRef = useRef<HTMLDivElement>(null);
	const stairsRef = useRef<HTMLDivElement>(null);
	const upperFloorRef = useRef<HTMLDivElement>(null);
	const tilesRef = useRef<HTMLDivElement>(null);
	const flipRef = useRef<HTMLButtonElement>(null);
	const dollRef = useRef<SVGSVGElement>(null);
	const mirrorRef = useRef<HTMLDivElement>(null);
	const mirrorDollRef = useRef<SVGSVGElement>(null);

	const { doors, projectsAt, pictures, eventsAt, banners, hallAt, upstairsAt, end } =
		plan(projects, events);
	/** How far to scroll to have a place at the left of the window. */
	const anchor = ([a, l]: At) => ({ top: `calc((${at(plus(GARDEN, a, l))}) / ${PACE})` });

	useEffect(() => {
		const wrap = wrapRef.current!;
		const home = homeRef.current!;
		const world = worldRef.current!;
		const ground = groundRef.current!;
		const floor = floorRef.current!;
		const front = frontRef.current!;
		const stairs = stairsRef.current!;
		const upperFloor = upperFloorRef.current!;
		const tiles = tilesRef.current!;
		const flip = flipRef.current!;
		const mirror = mirrorRef.current!;
		const dolls = [dollRef.current!, mirrorDollRef.current!];
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

		const lights = [...world.querySelectorAll<HTMLElement>("[data-light]")].map((el) => ({
			el,
			left: 0,
			right: 0,
		}));
		const tilts = [...world.querySelectorAll<HTMLElement>("[data-tilt]")].map((el) => ({
			el,
			angle: 0,
			speed: 0,
		}));
		const ropes = [...world.querySelectorAll<SVGGElement>("[data-rope]")].map((el) => ({
			el,
			span: Number(el.dataset.rope),
			middle: 0,
			sway: 0,
			speed: 0,
		}));

		// the page opens on the street, not at the far end of the garden
		if (!location.hash && scrollY === 0) scrollTo({ top: home.offsetTop, behavior: "instant" });

		let garden = home.offsetTop; // px to scroll to get out of the garden
		let unit = 1; // px per --u
		let dollAt = 0; // middle of the doll on screen
		let stairsAt = 0;
		let x = 0;
		const measure = () => {
			// when the window changes size, stay beside the same things
			const grown = home.offsetTop - garden;
			garden = home.offsetTop;
			if (grown) scrollBy({ top: grown, behavior: "instant" });
			const box = flip.parentElement!.getBoundingClientRect();
			if (!box.height) return; // the page is hidden
			unit = box.height / DOLL;
			dollAt = box.left + box.width / 2;
			const edge = world.getBoundingClientRect().left;
			stairsAt = stairs.getBoundingClientRect().left - edge;
			for (const l of lights) {
				const b = l.el.getBoundingClientRect();
				l.left = b.left - edge;
				l.right = b.right - edge;
			}
			for (const r of ropes) {
				const b = r.el.getBoundingClientRect();
				r.middle = b.left + b.width / 2 - edge;
			}
		};
		const target = () =>
			PACE *
			(Math.max(0, Math.min(wrap.offsetHeight - innerHeight, -wrap.getBoundingClientRect().top)) -
				garden);
		/** Puts everything where it belongs for the current x. Returns the climb, 0 to 1. */
		const place = () => {
			const done = (x + dollAt - stairsAt + (STEP / 2) * unit) / (RUN * unit);
			const climb = Math.max(0, Math.min(1, done));
			const y = climb * RISE * unit;
			world.style.transform = `translate3d(${-x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
			front.style.transform = world.style.transform;
			floor.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`;
			ground.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
			const along = (x - stairsAt - RUN * unit).toFixed(1);
			upperFloor.style.transform = `translate3d(${along}px,0,0)`;
			tiles.style.transform = `translate3d(${-along}px,0,0)`;
			return climb;
		};
		x = target();
		world.style.transform = `translate3d(${-x}px,0,0)`;
		measure();
		place();

		let phase = 0;
		let walk = 0;
		let stroll = 0; // speed, evened out so that the legs do not follow every tick of the wheel
		let facing = 1;
		let turn = 1;
		let view: "front" | "back" = "front";
		let wave = 1;
		let waveUntil = performance.now() + 3200;
		let rest = 0; // seconds stood still
		let hop = 0;
		let hopSpeed = 0;
		let raf = 0;
		let last = performance.now();
		let visible = true;
		const held: number[] = []; // the arrow keys that are down, the newest last
		let way = 0; // where they lead: -1, 0 or 1
		let wayUntil = 0; // a quick tap still takes a whole step
		let pull = 0; // how fast the keys walk her now, from -1 to 1
		let spot = 0; // the scroll position they have reached, with its fraction

		/** Walks along at an even pace for as long as an arrow key is down. */
		const march = (now: number, dt: number) => {
			const to = held.length || now < wayUntil ? way : 0;
			pull += (to - pull) * (1 - Math.exp(-dt * 12));
			if (!to && Math.abs(pull) < 0.02) pull = 0;
			if (!pull) return;
			if (Math.abs(scrollY - spot) > 2) spot = scrollY; // scrolled some other way too
			const most = document.documentElement.scrollHeight - innerHeight;
			spot = Math.max(0, Math.min(most, spot + (pull * SPEED * unit * dt) / PACE));
			// the page scrolls smoothly unless told not to, which would trip her up here
			scrollTo({ top: spot, behavior: "instant" });
		};

		const frame = (now: number) => {
			const passed = Math.max(0.001, (now - last) / 1000);
			const dt = Math.min(1 / 30, passed);
			last = now;
			march(now, Math.min(0.1, passed)); // as fast on a slow computer
			const goal = target();
			const before = x;
			x = still ? goal : x + (goal - x) * (1 - Math.exp(-dt * 9));
			if (Math.abs(goal - x) < 0.1) x = goal;
			const moved = x - before;
			const speed = Math.abs(moved) / dt;
			const climb = place();
			const here = x + dollAt;
			// only the polished floors indoors reflect, and only faintly
			const outside = here < (FRONT + 122 + WALL) * unit;
			mirror.style.opacity = outside || (climb > 0 && climb < 1) ? "0" : "0.13";

			let looking = false;
			for (const l of lights) {
				const near = here > l.left - unit * 26 && here < l.right + unit * 8;
				if (near !== "lit" in l.el.dataset) {
					if (near) l.el.dataset.lit = "";
					else delete l.el.dataset.lit;
				}
				if (here > l.left && here < l.right) looking = true;
			}

			if (!still) {
				if (speed > 30) {
					facing = held.length ? way : Math.sign(moved);
					rest = 0;
					if (waveUntil < now + 2000) waveUntil = 0;
				} else rest += dt;
				const ease = 1 - Math.exp(-dt * 9);
				stroll += (speed - stroll) * (1 - Math.exp(-dt * 5));
				walk += (Math.min(1, stroll / 160) - walk) * (1 - Math.exp(-dt * 6));
				// slow steps keep to the ground; faster ones level off at an easy pace
				const steps = stroll / ((unit * DOLL) / DOLL_HEIGHT) / STRIDE;
				phase += BRISK * (1 - Math.exp(-steps / BRISK)) * dt;
				wave += ((now < waveUntil ? 1 : 0) - wave) * ease;
				hopSpeed += 2600 * dt;
				hop = Math.min(0, hop + hopSpeed * dt);
				if (hop === 0) hopSpeed = 0;

				// stood in front of something, the doll turns to look at it
				const wanted = looking && rest > 0.45 && now > waveUntil ? "back" : "front";
				turn += ((wanted === view ? facing : 0) - turn) * (1 - Math.exp(-dt * 15));
				if (wanted !== view && Math.abs(turn) < 0.12) {
					view = wanted;
					for (const d of dolls) faceDoll(d, view);
				}
				for (const d of dolls) poseDoll(d, { phase, walk, wave, time: now / 1000 });
				flip.style.transform = `translateY(${hop.toFixed(1)}px) scaleX(${turn.toFixed(3)})`;
				mirror.style.transform = `translateY(${(-hop).toFixed(1)}px) scale(${turn.toFixed(3)},-1)`;

				for (const t of tilts) {
					if (!t.angle && !t.speed) continue;
					t.speed += (-t.angle * 70 - t.speed * 2.6) * dt;
					t.angle += t.speed * dt;
					if (Math.abs(t.angle) < 0.02 && Math.abs(t.speed) < 0.05) t.angle = t.speed = 0;
					t.el.style.transform = `rotate(${t.angle.toFixed(2)}deg)`;
				}
				for (const r of ropes) {
					if (speed > 30 && Math.abs(here - r.middle) < (r.span * unit) / 2)
						r.speed += Math.sign(moved) * Math.min(speed, 1200) * dt * 0.12;
					if (!r.sway && !r.speed) continue;
					r.speed += (-r.sway * 60 - r.speed * 2.2) * dt;
					r.sway += r.speed * dt;
					if (Math.abs(r.sway) < 0.01 && Math.abs(r.speed) < 0.02) r.sway = r.speed = 0;
					const s = Math.max(-7, Math.min(7, r.sway));
					const { paths, ends } = twist(r.span, s);
					[...paths, ...ends].forEach((value, i) =>
						r.el.children[i].setAttribute(i < paths.length ? "d" : "transform", value),
					);
				}
			}
			raf = visible ? requestAnimationFrame(frame) : 0;
		};

		const watch = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible && !raf) {
				last = performance.now();
				raf = requestAnimationFrame(frame);
			}
		});
		watch.observe(wrap);
		// water and leaves only move while they are on screen
		const moving = new IntersectionObserver((entries) => {
			for (const { target: el, isIntersecting } of entries)
				el.toggleAttribute("data-live", isIntersecting);
		});
		for (const el of world.querySelectorAll("[data-moving]")) moving.observe(el);
		const sizes = new ResizeObserver(measure);
		sizes.observe(wrap);
		sizes.observe(flip.parentElement!);

		const hello = () => {
			waveUntil = performance.now() + 2200;
			if (!still && hop === 0) hopSpeed = -640;
		};
		const nudge = (e: Event) => {
			const t = tilts.find((q) => q.el.contains(e.target as Node));
			if (t && !still) t.speed += (Math.random() < 0.5 ? -1 : 1) * 42;
		};
		const wayOf = (e: KeyboardEvent) => ({ ArrowRight: 1, ArrowLeft: -1 })[e.key];
		const letGo = () => {
			held.length = 0;
			wayUntil = 0;
		};
		const key = (e: KeyboardEvent) => {
			// with one of these down, the system may never say that the arrow was let go
			if (e.metaKey || e.ctrlKey || e.altKey) return letGo();
			const to = wayOf(e);
			if (!to || !visible) return;
			e.preventDefault();
			if (e.repeat) return;
			if (!held.includes(to)) held.push(to);
			way = to;
			wayUntil = performance.now() + 220;
			if (!pull) spot = scrollY;
		};
		const keyUp = (e: KeyboardEvent) => {
			const i = held.indexOf(wayOf(e) ?? 0);
			if (i < 0) return;
			held.splice(i, 1);
			if (held.length) way = held[held.length - 1];
		};
		// tabbing to a link walks the doll to it
		const focus = (e: FocusEvent) => {
			const el = e.target as HTMLElement;
			if (!el.matches(":focus-visible")) return;
			const box = el.getBoundingClientRect();
			if (box.left > 0 && box.right < innerWidth) return;
			scrollTo({ top: wrap.offsetTop + garden + (x + box.left - innerWidth * 0.3) / PACE });
		};
		flip.addEventListener("click", hello);
		world.addEventListener("click", nudge);
		world.addEventListener("focusin", focus);
		addEventListener("keydown", key);
		addEventListener("keyup", keyUp);
		addEventListener("blur", letGo);

		return () => {
			cancelAnimationFrame(raf);
			watch.disconnect();
			moving.disconnect();
			sizes.disconnect();
			flip.removeEventListener("click", hello);
			world.removeEventListener("click", nudge);
			world.removeEventListener("focusin", focus);
			removeEventListener("keydown", key);
			removeEventListener("keyup", keyUp);
			removeEventListener("blur", letGo);
		};
	}, []);

	return (
		<div
			ref={wrapRef}
			className="relative [--ground:20svh] [--l:max(18.5rem,calc(var(--u)*36))] [--u:min(1svh,1.13vw)] [--h:min(calc(100svh-var(--ground)-3.9rem),calc(var(--u)*122))] max-md:[--ground:24svh]"
			style={{ height: `calc((${at(plus(GARDEN, ...end))} - 100vw) / ${PACE} + 100svh)` }}
		>
			{/* where the menu links land */}
			<span id="about" className="absolute top-0" />
			<span ref={homeRef} id="home" className="absolute" style={anchor([0, 0])} />
			<span id="projects" className="absolute" style={anchor(plus(projectsAt, -4))} />
			<span id="events" className="absolute" style={anchor(plus(eventsAt, -4))} />

			<div className="sticky top-0 h-svh overflow-clip">
				<Sky />
				{/* the floors, painted from above and tilted away towards the wall */}
				<div
					ref={groundRef}
					aria-hidden
					className="absolute inset-x-0 bottom-0 h-(--ground) overflow-clip bg-[#5a2024] will-change-transform [perspective-origin:50%_calc(var(--u)*-40)] [perspective:calc(var(--u)*100)]"
				>
					<div className="absolute top-0 -left-[60%] h-[calc(var(--u)*60)] w-[220%] origin-top rotate-x-90 transform-3d">
						<div ref={floorRef} className="absolute inset-0">
							{(
								[
									// from a little further than the garden goes, as the tilt shows more of it
									["street", [-GARDEN[0] - 60, -GARDEN[1]], projectsAt],
									["red", projectsAt, eventsAt],
									["wood", eventsAt, hallAt],
									["parquet", hallAt, end],
								] as [string, At, At][]
							).map(([name, from, to]) => (
								<div
									key={name}
									className="absolute inset-y-0 bg-size-[calc(var(--u)*150)_calc(var(--u)*60)]"
									style={{
										// the tilted sheet starts 60% of a screen to the left
										left: `calc(${100 * (0.6 / 2.2)}% + ${at(from)})`,
										width: across(from, to),
										backgroundImage: art(`floor-${name}`),
									}}
								/>
							))}
							{/* a stone doorstep in every doorway, where one floor meets the next */}
							{doors.map((door) => (
								<div
									key={door.join()}
									className="absolute inset-y-0 bg-size-[100%_100%]"
									style={{
										left: `calc(${100 * (0.6 / 2.2)}% + ${at(door)})`,
										width: u(WALL + 1),
										backgroundImage: art("doorstep"),
									}}
								/>
							))}
						</div>
					</div>
					<div className="absolute inset-x-0 top-0 h-[calc(var(--u)*5)] bg-linear-to-b from-[#3a0f22]/50 to-transparent" />
				</div>

				<div
					ref={worldRef}
					className="absolute top-0 bottom-(--ground) left-0 text-umber will-change-transform"
					style={{ width: at(end) }}
				>
					{/* the street; its trees carry on behind the building */}
					<div
						className="absolute overflow-clip"
						style={{ left: u(-10), bottom: u(-3), width: u(240), height: u(125) }}
					>
						<div className="absolute top-0 right-0" style={{ left: u(10), bottom: u(3) }}>
							<Leaning things={TREES} slow={7.4} />
						</div>
					</div>
					<Image
						src="/art/street.webp"
						alt=""
						width={2208}
						height={1500}
						unoptimized
						preload
						className="absolute left-0 h-[calc(var(--u)*125)] w-[calc(var(--u)*184)] max-w-none"
						style={{ bottom: u(-3) }}
					/>
					<div
						aria-hidden
						data-moving
						className="water absolute bottom-0 bg-size-[800%_600%]"
						style={{ left: u(34), width: u(26), height: u(34), backgroundImage: art("water") }}
					/>
					<Garden />
					<Leaning things={PLANTS} slow={5.2} />
					<h1
						className="font-title absolute left-[calc(var(--u)*7.5)] w-[calc(var(--u)*50)] text-[calc(var(--u)*6.5)] leading-[1] text-wine"
						style={{ bottom: u(DOLL + 3) }}
					>
						<Appear>{"Hi, I'm Jane, I love creating creative experiences through web."}</Appear>
					</h1>
					<div
						className="absolute bottom-[calc(var(--u)*-1.5)]"
						style={{ left: u(FRONT), width: u(114), height: u(68.4) }}
					>
						<MuseumFront className="h-full w-full overflow-visible" />
					</div>
					<Signpost left={58.6} />

					{/* the building, cut open */}
					<Room from={projectsAt} to={doors[1]} wall="wall-projects" />
					<Room from={eventsAt} to={doors[2]} wall="wall-events" />
					<Breeze from={projectsAt} to={doors[1]} wall="shade-projects" />
					<Breeze from={eventsAt} to={doors[2]} wall="shade-events" />
					<Ceiling from={doors[0]} to={doors[2]} />

					{/* the stairs, and the floor they lead to */}
					<div
						ref={stairsRef}
						aria-hidden
						className="absolute bottom-0 w-0"
						style={{ left: at(plus(hallAt, LANDING)) }}
					/>
					<div
						aria-hidden
						className="absolute bottom-0 bg-size-[calc(var(--u)*128)_calc(var(--u)*186)] bg-bottom-left"
						style={{
							left: at(hallAt),
							width: u(LANDING + RUN),
							height: `calc(var(--h) + ${u(RISE)})`,
							backgroundImage: art("stair-hall"),
						}}
					/>
					<div
						aria-hidden
						className="absolute bottom-0 bg-linear-to-b from-[#3a1622] to-[#5c2a2c]"
						style={{ left: at(upstairsAt), width: u(UPSTAIRS), height: u(RISE) }}
					/>
					<Gallery left={upstairsAt} />
					<Ceiling from={doors[2]} to={end} up={RISE} />
					<div
						aria-hidden
						className="absolute h-(--ground) overflow-clip"
						style={{
							left: at(upstairsAt),
							bottom: `calc(${u(RISE)} - var(--ground))`,
							width: u(UPSTAIRS),
						}}
					>
						{/* kept still in front of the window, like the floors below, while its tiles go by */}
						<div
							ref={upperFloorRef}
							className="absolute inset-y-0 left-0 w-screen will-change-transform [perspective-origin:50%_calc(var(--u)*-40)] [perspective:calc(var(--u)*100)]"
						>
							<div className="absolute top-0 -left-[60%] h-[calc(var(--u)*60)] w-[220%] origin-top rotate-x-90 transform-3d">
								<div
									ref={tilesRef}
									className="absolute inset-y-0 bg-size-[calc(var(--u)*132)_100%] will-change-transform"
									style={{
										left: `calc(${100 * (0.6 / 2.2)}% - ${u(BAY * 3)})`,
										width: u(UPSTAIRS + BAY * 6),
										backgroundImage: art("floor-terrace"),
									}}
								/>
							</div>
						</div>
						<div className="absolute inset-x-0 top-0 h-[calc(var(--u)*5)] bg-linear-to-b from-[#3a0f22]/45 to-transparent" />
					</div>
					<div
						aria-hidden
						className="absolute h-[calc(var(--u)*5)] bg-size-[calc(var(--u)*150)_100%]"
						style={{
							left: at(upstairsAt),
							bottom: `calc(${u(RISE - 5)} - var(--ground))`,
							width: u(UPSTAIRS),
							backgroundImage: art("cornice"),
						}}
					/>
					<Image
						src="/art/stairs.webp"
						alt=""
						width={1392}
						height={912}
						unoptimized
						className="absolute h-[calc(var(--u)*76)] w-[calc(var(--u)*116)] max-w-none"
						style={{ left: at(plus(hallAt, LANDING - 2)), bottom: u(-11) }}
					/>
					<Still name="garden-bench" left={plus(upstairsAt, BAY * 2 + 12.4)} w={36} h={24} bottom={u(RISE - 4)} />
					<Still name="garden-pot" left={plus(upstairsAt, BAY * 4 + 20.4)} w={12} h={11} bottom={u(RISE - 2.4)} />
					<Still name="geranium-0" left={plus(upstairsAt, BAY * 4 + 15.4)} w={22} h={20} bottom={u(RISE + 3.6)} />
					<Still name="geranium-1" left={plus(upstairsAt, BAY * 4 + 15.4)} w={22} h={20} bottom={u(RISE + 3.6)} />

					{doors.map((door, i) => i > 0 && (
						<div
							key={door.join()}
							aria-hidden
							className="absolute bottom-0 bg-size-[100%_calc(var(--u)*122)] bg-bottom"
							style={{
								left: at(door),
								width: u(WALL),
								// the last one also closes off the stairwell above the roof
								height: i === 2 ? `calc(var(--h) + ${u(RISE)})` : "var(--h)",
								backgroundImage: i === 2 ? `${art("door")}, ${art("door")}` : art("door"),
								backgroundRepeat: "no-repeat",
								backgroundPosition: i === 2 ? `bottom, 0 calc(100% - ${u(72)})` : "bottom",
							}}
						/>
					))}

					<Title left={projectsAt} colour="text-wine">Things you can experience</Title>
					<Bench left={plus(projectsAt, 20)} />
					<Entrance left={doors[0]} />
					<Leaning things={CORNER} slow={5.2} />
					{pictures.map((p) => (
						<div key={p.item.name}>
							<Picture {...p} />
							<Label item={p.item} left={plus(p.left, p.width + 11)} colour="text-wine" />
						</div>
					))}

					<Title left={eventsAt} colour="text-plum">Events people experienced</Title>
					<Bench left={plus(eventsAt, 20)} />
					{banners.map((b) => (
						<div key={b.item.name}>
							<Canvas {...b} />
							<Ropes left={b.left} width={b.width} />
							<Label item={b.item} left={plus(b.left, b.width + 6)} colour="text-plum" drop={DROP} />
							<Salon item={b.item} left={plus(b.left, b.width + 14, 1)} />
						</div>
					))}
				</div>

				<div
					className="pointer-events-none absolute left-[max(9vw,1rem)] aspect-[1000/1480] max-md:left-4"
					style={{ height: u(DOLL), bottom: `calc(var(--ground) - var(--u) * 5.5)` }}
				>
					<div
						ref={mirrorRef}
						aria-hidden
						className="pointer-events-none absolute inset-x-0 top-[98%] h-full opacity-0 transition-opacity duration-300"
						style={{ transform: "scaleY(-1)" }}
					>
						<Doll ref={mirrorDollRef} className="h-full w-full overflow-visible" />
					</div>
					<button
						ref={flipRef}
						type="button"
						aria-label="Say hi to the doll"
						className="absolute inset-0 cursor-pointer [&_svg>*]:pointer-events-auto"
					>
						<Doll ref={dollRef} className="h-full w-full overflow-visible" />
					</button>
				</div>

				{/* the banister passes in front of the doll */}
				<div
					ref={frontRef}
					aria-hidden
					className="pointer-events-none absolute top-0 bottom-(--ground) left-0 w-0 will-change-transform"
				>
					<Image
						src="/art/rail.webp"
						alt=""
						width={1440}
						height={1104}
						unoptimized
						className="absolute h-[calc(var(--u)*92)] w-[calc(var(--u)*120)] max-w-none"
						style={{ left: at(plus(hallAt, LANDING - 4)), bottom: u(-11) }}
					/>
				</div>

				<Socials className="absolute bottom-3 left-4 md:bottom-4 md:left-6" />
				<p className="plaque absolute right-4 bottom-3 px-4 py-2 text-[16px] text-umber md:right-6 md:bottom-4">
					Scroll to walk<span className="max-md:hidden">, or use the ← → keys</span>
				</p>
				<div className="absolute inset-x-0 top-0 text-umber">{children}</div>
			</div>
		</div>
	);
};

export default Walk;
