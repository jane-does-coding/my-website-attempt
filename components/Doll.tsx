import type { Ref } from "react";

/** A small painted figure with a big head, in pieces that turn about their joints. */

const PIECES = {
	hairBack: [220, 260, 640, 490],
	head: [190, 10, 660, 620],
	headBack: [190, 10, 660, 750],
	body: [380, 570, 330, 510],
	bodyBack: [380, 570, 330, 510],
	armUpper: [375, 630, 135, 250],
	armLower: [375, 760, 135, 260],
	thigh: [375, 890, 210, 410],
	shin: [350, 1120, 265, 345],
	shoe: [370, 1375, 310, 118],
} as const;

const JOINTS = {
	head: [540, 615],
	// both arms and both legs are the same drawing, at the front one's place
	shoulder: [441, 696],
	elbow: [441, 820],
	hip: [478, 985],
	knee: [478, 1195],
	ankle: [478, 1410],
} as const;

const ARM_BACK = 202;
const LEG_BACK = 124;
const LEG_LENGTH = 490;
/** How far a leg swings each way, in degrees. */
const SWING = 17;

export type Pose = {
	/** Where the doll is in its stride, in radians. */
	phase: number;
	/** 0 standing still, 1 walking. */
	walk: number;
	/** 0 arms down, 1 waving hello. */
	wave: number;
	/** Seconds, for breathing and the waving hand. */
	time: number;
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Joint angles in degrees, plus how far the body sinks. */
const angles = ({ phase, walk, wave, time }: Pose) => {
	const swing = Math.sin(phase) * walk;
	// the knee bends and straightens without a sudden start or stop
	const lift = (p: number) => ((1 + Math.cos(p)) / 2) ** 2 * 32 * walk;
	const hipBack = -2.5 * (1 - walk) - SWING * swing;
	const hipFront = 2.5 * (1 - walk) + SWING * swing;
	const kneeBack = lift(phase);
	const kneeFront = lift(phase + Math.PI);
	return {
		hipBack,
		hipFront,
		kneeBack,
		kneeFront,
		// the feet stay closer to flat than the legs do
		ankleBack: -0.75 * (hipBack + kneeBack),
		ankleFront: -0.75 * (hipFront + kneeFront),
		// each elbow bends a little more as its arm comes forward
		shoulderBack: mix(-9 + 15 * swing, -82, wave),
		elbowBack: mix(-4 - 7 * walk + 7 * swing, -52 + Math.sin(time * 9) * 14, wave),
		shoulderFront: 11 - 15 * swing,
		elbowFront: -4 - 7 * walk - 7 * swing,
		head: Math.sin(phase * 2 - 0.6) * 0.6 * walk + Math.sin(time * 1.3) * 1 - wave * 3,
		sink: 0.6 * LEG_LENGTH * (1 - Math.cos((SWING * swing * Math.PI) / 180)),
	};
};

const turn = (angle: number, [x, y]: readonly [number, number]) =>
	`rotate(${angle.toFixed(2)} ${x} ${y})`;

const transforms = (pose: Pose): Record<string, string> => {
	const a = angles(pose);
	return {
		all: `translate(0 ${a.sink.toFixed(2)})`,
		head: turn(a.head, JOINTS.head),
		shoulderBack: turn(a.shoulderBack, JOINTS.shoulder),
		elbowBack: turn(a.elbowBack, JOINTS.elbow),
		shoulderFront: turn(a.shoulderFront, JOINTS.shoulder),
		elbowFront: turn(a.elbowFront, JOINTS.elbow),
		hipBack: turn(a.hipBack, JOINTS.hip),
		kneeBack: turn(a.kneeBack, JOINTS.knee),
		ankleBack: turn(a.ankleBack, JOINTS.ankle),
		hipFront: turn(a.hipFront, JOINTS.hip),
		kneeFront: turn(a.kneeFront, JOINTS.knee),
		ankleFront: turn(a.ankleFront, JOINTS.ankle),
	};
};

export const poseDoll = (svg: SVGSVGElement, pose: Pose) => {
	const next = transforms(pose);
	for (const g of svg.querySelectorAll<SVGGElement>("[data-joint]"))
		g.setAttribute("transform", next[g.dataset.joint!]);
};

/** Shows the character from the front, or from behind. */
export const faceDoll = (svg: SVGSVGElement, view: "front" | "back") => {
	for (const g of svg.querySelectorAll<SVGGElement>("[data-view]"))
		g.setAttribute("display", g.dataset.view === view ? "inline" : "none");
};

/** How far the doll travels in one radian of its stride, in drawing units. */
export const STRIDE = (2 * LEG_LENGTH * Math.sin((SWING * Math.PI) / 180)) / Math.PI;
/** Height of the drawing, in the same units. */
export const DOLL_HEIGHT = 1480;

const START = transforms({ phase: 0, walk: 0, wave: 1, time: 0 });

const Joint = ({ name, children }: { name: string; children: React.ReactNode }) => (
	<g data-joint={name} transform={START[name]}>
		{children}
	</g>
);

const Piece = ({ name }: { name: keyof typeof PIECES }) => {
	const [x, y, width, height] = PIECES[name];
	return <image href={`/art/doll/${name}.webp`} x={x} y={y} width={width} height={height} />;
};

/** Pegged like a puppet: the lower half has a round end and sits on top of the upper one. */
const Leg = ({ side }: { side: "Back" | "Front" }) => (
	<g transform={side === "Back" ? `translate(${LEG_BACK} 0)` : undefined}>
		<Joint name={`hip${side}`}>
			<Piece name="thigh" />
			<Joint name={`knee${side}`}>
				<Joint name={`ankle${side}`}>
					<Piece name="shoe" />
				</Joint>
				<Piece name="shin" />
			</Joint>
		</Joint>
	</g>
);

const Arm = ({ side }: { side: "Back" | "Front" }) => (
	<g transform={side === "Back" ? `translate(${ARM_BACK} 0)` : undefined}>
		<Joint name={`shoulder${side}`}>
			<Piece name="armUpper" />
			<Joint name={`elbow${side}`}>
				<Piece name="armLower" />
			</Joint>
		</Joint>
	</g>
);

/** Painted twice: `name` from the front, and the same from behind. */
const Turning = ({ name }: { name: "head" | "body" }) => (
	<>
		<g data-view="front">
			<Piece name={name} />
		</g>
		<g data-view="back" display="none">
			<Piece name={`${name}Back`} />
		</g>
	</>
);

type Props = { ref?: Ref<SVGSVGElement>; className?: string; style?: React.CSSProperties };

const Doll = ({ ref, className, style }: Props) => (
	<svg ref={ref} style={style} viewBox={`40 0 1000 ${DOLL_HEIGHT}`} aria-hidden className={className}>
		<Joint name="all">
			<Joint name="head">
				<Piece name="hairBack" />
			</Joint>
			<Arm side="Back" />
			<Leg side="Back" />
			<Leg side="Front" />
			<Turning name="body" />
			<Arm side="Front" />
			<Joint name="head">
				<Turning name="head" />
			</Joint>
		</Joint>
	</svg>
);

export default Doll;
