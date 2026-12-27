import Image from "next/image";
import { ABOUT, type Card } from "@/app/about";
import { art, at, type At, plus, u } from "@/components/place";

/**
 * The garden to the left of the street, which says who Jane is. Its far end is
 * at 0: a tree and a bench, then a pergola with a card hanging in each gap, and
 * a gate in the wall. The wall ends where the floor begins; what stands in front
 * of it has its foot at FOOT, on the floor.
 */

const PERGOLA: At = [94, 0]; // the first column
const GAP = 18; // room round a card, from column to column
const COLUMNS = Array.from({ length: ABOUT.length + 1 }, (_, i) => plus(PERGOLA, i * GAP, i));
const LAST = COLUMNS[ABOUT.length];
const ARCH = plus(LAST, 13);

const FOOT = -1.6;

/** How long the garden is. */
export const GARDEN = plus(ARCH, 43);

type Piece = { name: string; left: At; w: number; h: number; bottom?: string };

export const Still = ({ name, left, w, h, bottom = u(-3) }: Piece) => (
	<div
		aria-hidden
		className="pointer-events-none absolute bg-size-[100%_100%]"
		style={{ left: at(left), bottom, width: u(w), height: u(h), backgroundImage: art(name) }}
	/>
);

/** Leaves that move in the wind, fixed at the bottom or, when they hang, at the top. */
const Leaves = ({
	lean,
	slow,
	hung = false,
	...piece
}: Piece & { lean: number; slow: number; hung?: boolean }) => (
	<div
		aria-hidden
		data-moving
		className="pointer-events-none absolute"
		style={{
			left: at(piece.left),
			bottom: piece.bottom ?? u(-3),
			width: u(piece.w),
			height: u(piece.h),
		}}
	>
		<div
			className={`lean absolute inset-0 bg-size-[100%_100%] ${hung ? "origin-top" : "origin-bottom"}`}
			style={
				{
					backgroundImage: art(piece.name),
					"--lean": `${lean}deg`,
					"--time": `${slow}s`,
					"--late": `${piece.left[0] / 60 - 8}s`,
				} as React.CSSProperties
			}
		/>
	</div>
);

type Planted = { left: At; lean: number[]; slow: number };

/** One of the plants from the street, in as many layers as it has leans. */
const Plant = ({ name, w, h, y = -3, left, lean, slow }: Planted & { name: string; w: number; h: number; y?: number }) =>
	lean.map((by, i) => (
		<Leaves
			key={i}
			name={`${name}-${i}`}
			left={left}
			bottom={u(y)}
			w={w}
			h={h}
			lean={by}
			slow={slow + i * 0.9}
		/>
	));

const Trees = ({ left }: { left: At }) => (
	<Plant name="tree-low" y={3} w={86} h={38} left={left} lean={[0.5, 1.1]} slow={7.4} />
);
const Shrub = ({ left }: { left: At }) => (
	<Plant name="shrub" w={30} h={22} left={left} lean={[0.7, 1.5]} slow={5.9} />
);

/** The shade under something, `w` wide, that settles it on the floor. */
const Shade = ({ left, w }: { left: At; w: number }) => (
	<div
		aria-hidden
		className="absolute bg-[radial-gradient(closest-side,rgb(50_20_45/.55),rgb(50_20_45/.3)_60%,transparent)]"
		style={{ left: at(plus(left, -w / 2)), bottom: u(FOOT - 1.7), width: u(w), height: u(3) }}
	/>
);

/** A small round of earth and grass that something grows from. */
const Ground = ({ left }: { left: At }) => (
	<Still name="garden-ground-0" left={plus(left, -13)} bottom={u(-6.4)} w={26} h={7} />
);

const Pot = ({ left }: { left: At }) => (
	<>
		<Shade left={left} w={11} />
		<Leaves name="geranium-0" left={plus(left, -11)} bottom={u(3.6)} w={22} h={20} lean={1.6} slow={5.4} />
		<Leaves name="geranium-1" left={plus(left, -11)} bottom={u(3.6)} w={22} h={20} lean={2.6} slow={6.1} />
		<Still name="garden-pot" left={plus(left, -6)} bottom={u(FOOT - 0.8)} w={12} h={11} />
	</>
);

/** A card on two strings, tied to the beam. */
const Hanging = ({ card, left }: { card: Card; left: At }) => (
	<div className="absolute w-(--l)" style={{ left: at(left), bottom: "var(--arbor)" }}>
		<div className="absolute top-0 inset-x-0">
			{["left-[14%]", "right-[14%]"].map((side) => (
				<span
					key={side}
					aria-hidden
					className={`absolute top-0 h-[calc(var(--u)*4)] w-[1.5px] bg-[#6b4a3a] ${side}`}
				/>
			))}
			<div className="absolute inset-x-0 top-[calc(var(--u)*4)] flex flex-col gap-2.5 bg-cream p-4 text-[16.5px] leading-snug text-umber shadow-[3px_6px_12px_rgb(60_50_40/.28)]">
				<h3 className="font-title text-[32px] leading-none text-pine">{card.title}</h3>
				{card.text.map((line) => (
					<p key={line} className="text-pretty">
						{line}
					</p>
				))}
				{card.facts && (
					<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
						{card.facts.map(([name, value]) => (
							<div key={name} className="contents">
								<dt className="text-rust italic">{name}</dt>
								<dd>{value}</dd>
							</div>
						))}
					</dl>
				)}
				{card.link && (
					<a
						href={card.link.href}
						target="_blank"
						rel="noreferrer"
						className="inked inked-on self-start py-1 font-medium text-pine"
					>
						{card.link.text}
					</a>
				)}
			</div>
		</div>
	</div>
);

const Garden = () => (
	<section
		aria-label="About me"
		className="absolute inset-y-0 [--arbor:min(calc(var(--h)-var(--u)*8),calc(var(--u)*96))]"
		style={{ right: "100%", width: at(GARDEN) }}
	>
		{/* the trees and the wall go on from the ones in the street */}
		<div className="absolute bottom-0 left-0 overflow-clip" style={{ right: u(10), height: u(90) }}>
			{Array.from({ length: 6 }, (_, i) => (
				<Trees key={i} left={[-6 + i * 40, i * 0.55]} />
			))}
		</div>
		{/* the wall, up to the gate and on from it */}
		{[
			{ left: 0, right: u(35) },
			{ right: 0, width: u(9) },
		].map((place, i) => (
			<div
				key={i}
				aria-hidden
				className="absolute bottom-0 bg-size-[calc(var(--u)*160)_calc(var(--u)*16)]"
				style={{ ...place, height: u(13), backgroundImage: art("garden-wall") }}
			/>
		))}

		<Ground left={[5.5, 0]} />
		<Still name="garden-tree" left={[-14, 0]} w={84} h={102} />
		<Leaves name="garden-leaves-0" left={[-14, 0]} bottom={u(41)} w={86} h={72} lean={0.7} slow={8.2} />
		<Leaves name="garden-leaves-1" left={[-14, 0]} bottom={u(41)} w={86} h={72} lean={1.2} slow={7.1} />
		<h2
			className="font-title absolute text-[calc(var(--u)*9.4)] leading-[0.95] whitespace-nowrap text-pine"
			style={{ left: u(40), bottom: u(45) }}
		>
			About me
		</h2>
		<Shade left={[58, 0]} w={34} />
		<Still name="garden-bench" left={[44, 0]} bottom={u(FOOT - 2)} w={36} h={24} />

		{COLUMNS.map((left) => (
			<Shade key={left.join()} left={left} w={15} />
		))}
		{COLUMNS.map((left) => (
			<div
				key={left.join()}
				aria-hidden
				className="absolute"
				style={{
					left: at(plus(left, -6.5)),
					bottom: u(-3),
					width: u(13),
					height: `calc(var(--arbor) + ${u(7)})`,
					// only the shaft stretches when the pergola is taller
					borderImage: `${art("garden-column")} 132 0 108 0 fill / ${u(11)} 0 ${u(9)} 0 stretch`,
				}}
			/>
		))}
		<div
			aria-hidden
			className="absolute bg-size-[calc(var(--u)*120)_100%]"
			style={{
				left: at(plus(PERGOLA, -7)),
				width: at(plus(LAST, 14 - PERGOLA[0])),
				bottom: `calc(var(--arbor) - ${u(1.6)})`,
				height: u(8),
				backgroundImage: art("garden-beam"),
			}}
		/>
		{COLUMNS.map((left, i) => {
			const tall = i % 3 === 0;
			const h = tall ? 34 : 26;
			return (
				<Leaves
					key={left.join()}
					hung
					name={`garden-vine-${tall ? 0 : i}`}
					left={plus(left, -15)}
					bottom={`calc(var(--arbor) + ${u(7 - h)})`}
					w={30}
					h={h}
					lean={1.5}
					slow={6 + i * 0.5}
				/>
			);
		})}
		{ABOUT.map((card, i) => (
			<Hanging key={card.title} card={card} left={plus(COLUMNS[i], GAP / 2)} />
		))}
		{/* one thing in the middle of each gap, clear of the columns */}
		<Pot left={plus(COLUMNS[0], GAP / 2, 0.5)} />
		<Ground left={plus(COLUMNS[1], GAP / 2, 0.5)} />
		<Shrub left={plus(COLUMNS[1], GAP / 2 - 15, 0.5)} />
		<Still name="garden-ground-1" left={plus(COLUMNS[1], GAP / 2 - 13, 0.5)} bottom={u(-5.2)} w={26} h={6} />
		<Pot left={plus(COLUMNS[2], GAP / 2, 0.5)} />

		{/* the background trees again, lower, so that they fill the gate down to the ground */}
		<div
			className="absolute bg-linear-to-t from-[#8fa873] from-60% to-transparent"
			style={{ left: at(plus(ARCH, 8)), bottom: u(-1.4), width: u(24), height: u(20) }}
		/>
		<div
			className="absolute overflow-clip"
			style={{ left: at(plus(ARCH, 8)), bottom: u(-1.4), width: u(24), height: u(48) }}
		>
			<Plant name="tree-low" y={-7} w={86} h={38} left={[-22, 0]} lean={[0.5, 1.1]} slow={7.4} />
		</div>
		<Image
			src="/art/garden-arch.webp"
			alt=""
			width={540}
			height={792}
			unoptimized
			className="absolute h-[calc(var(--u)*66)] w-[calc(var(--u)*45)] max-w-none"
			style={{ left: at(ARCH), bottom: u(-3) }}
		/>
		<Still name="garden-rocks" left={plus(ARCH, 5)} w={30} h={8} />
	</section>
);

export default Garden;
