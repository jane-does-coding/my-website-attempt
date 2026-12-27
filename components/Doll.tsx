import type { Ref } from "react";

/** The puppet from Scruples, cut into pieces that turn about their joints. */

const PIECES = {
	head: [336, 24, 449, 441],
	headBack: [336, 24, 449, 441],
	body: [297, 400, 437, 622],
	armBackUpper: [630, 469, 262, 129],
	armBackLower: [823, 264, 175, 284],
	armFrontUpper: [251, 509, 227, 174],
	armFrontLower: [27, 615, 291, 244],
	thigh: [579, 905, 157, 257],
	shin: [630, 1065, 275, 417],
} as const;

const JOINTS = {
	head: [548, 450],
	shoulderBack: [672, 550],
	elbowBack: [857, 507],
	shoulderFront: [436, 552],
	elbowFront: [285, 643],
	hip: [635, 960],
	knee: [682, 1106],
} as const;

// the same leg is used twice, so both feet point the way the doll walks
const LEG_BACK = 0;
const LEG_FRONT = -165;
const LEG_LENGTH = 515;
/** How far a leg swings each way, in degrees. */
const SWING = 20;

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
	const hipBack = 15 - SWING * swing;
	const hipFront = 15 + SWING * swing;
	return {
		hipBack,
		hipFront,
		kneeBack: -9 + lift(phase),
		kneeFront: -9 + lift(phase + Math.PI),
		shoulderBack: mix(82 + 17 * swing, 0, wave),
		elbowBack: mix(60 - 14 * walk, Math.sin(time * 9) * 16, wave),
		shoulderFront: -42 - 18 * swing,
		elbowFront: -12 - 10 * walk,
		head: Math.sin(phase * 2 - 0.6) * 0.6 * walk + Math.sin(time * 1.3) * 1.2 - wave * 4,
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
		shoulderBack: turn(a.shoulderBack, JOINTS.shoulderBack),
		elbowBack: turn(a.elbowBack, JOINTS.elbowBack),
		shoulderFront: turn(a.shoulderFront, JOINTS.shoulderFront),
		elbowFront: turn(a.elbowFront, JOINTS.elbowFront),
		hipBack: turn(a.hipBack, JOINTS.hip),
		kneeBack: turn(a.kneeBack, JOINTS.knee),
		hipFront: turn(a.hipFront, JOINTS.hip),
		kneeFront: turn(a.kneeFront, JOINTS.knee),
	};
};

export const poseDoll = (svg: SVGSVGElement, pose: Pose) => {
	const next = transforms(pose);
	for (const g of svg.querySelectorAll<SVGGElement>("[data-joint]"))
		g.setAttribute("transform", next[g.dataset.joint!]);
};

/** Shows the doll's face, or the back of its head. */
export const faceDoll = (svg: SVGSVGElement, view: "front" | "back") => {
	for (const g of svg.querySelectorAll<SVGGElement>("[data-view]"))
		g.setAttribute("display", g.dataset.view === view ? "inline" : "none");
};

/** How far the doll travels in one radian of its stride, in drawing units. */
export const STRIDE = (2 * LEG_LENGTH * Math.sin((SWING * Math.PI) / 180)) / Math.PI;
/** Height of the drawing, in the same units. */
export const DOLL_HEIGHT = 1480;

const START = transforms({ phase: 0, walk: 0, wave: 1, time: 0 });

const Piece = ({ name }: { name: keyof typeof PIECES }) => {
	const [x, y, width, height] = PIECES[name];
	return <image href={`/art/doll/${name}.webp`} x={x} y={y} width={width} height={height} />;
};

const Joint = ({ name, children }: { name: string; children: React.ReactNode }) => (
	<g data-joint={name} transform={START[name]}>
		{children}
	</g>
);

const Leg = ({ side, shift }: { side: "Back" | "Front"; shift: number }) => (
	<g transform={`translate(${shift} 0)`}>
		<Joint name={`hip${side}`}>
			<Piece name="thigh" />
			<Joint name={`knee${side}`}>
				<Piece name="shin" />
			</Joint>
		</Joint>
	</g>
);

type Props = { ref?: Ref<SVGSVGElement>; className?: string; style?: React.CSSProperties };

const Doll = ({ ref, className, style }: Props) => (
	<svg ref={ref} style={style} viewBox={`40 0 1000 ${DOLL_HEIGHT}`} aria-hidden className={className}>
		<Joint name="all">
			<Joint name="shoulderBack">
				<Piece name="armBackUpper" />
				<Joint name="elbowBack">
					<Piece name="armBackLower" />
				</Joint>
			</Joint>
			<Leg side="Back" shift={LEG_BACK} />
			<Leg side="Front" shift={LEG_FRONT} />
			<Piece name="body" />
			<Joint name="head">
				<g data-view="front">
					<Piece name="head" />
				</g>
				<g data-view="back" display="none">
					<Piece name="headBack" />
				</g>
			</Joint>
			<Joint name="shoulderFront">
				<Piece name="armFrontUpper" />
				<Joint name="elbowFront">
					<Piece name="armFrontLower" />
				</Joint>
			</Joint>
		</Joint>
	</svg>
);

export default Doll;
