import localFont from "next/font/local";

const leakingInk = localFont({ src: "./Leakingink-Regular.ttf" });
const writtenScribble = localFont({ src: "./Writtenscribble-Regular.ttf" });
const jnae = localFont({ src: "./Jnae-Regular.ttf" });
const washingMachine = localFont({ src: "./Washingmachine-Regular.ttf" });

export const FONTS = [
	{ name: "Leaking Ink", font: leakingInk },
	{ name: "Written Scribble", font: writtenScribble },
	{ name: "Jnae", font: jnae },
	{ name: "Washing Machine", font: washingMachine },
];
