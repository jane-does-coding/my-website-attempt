/** One of the cards hanging in the garden. */
export type Card = {
	title: string;
	text: string[];
	facts?: [label: string, value: string][];
	link?: { text: string; href: string };
};

export const ABOUT: Card[] = [
	{
		title: "Who I am",
		text: [
			"I'm Jane, a creative developer, UI/UX designer and engineer in the USA.",
			"I also make my own fonts.",
		],
	},
	{
		title: "What I do",
		text: [
			"At Hack Club, I organize events where teenagers get together and make things.",
			"I go to hackathons too, and I've won more than 10. One was Waystar's Hack the SDLC in 2026, with What the Duck, a set of AI tools for sprint planning.",
		],
	},
	{
		title: "What I use",
		text: [],
		facts: [
			["Websites", "TypeScript, React, Next.js, Svelte, Tailwind"],
			["Servers", "Node.js, Express, Prisma, Supabase, MongoDB"],
			["Drawing", "Figma, Procreate"],
			["Games", "Godot"],
		],
		link: { text: "See my GitHub", href: "https://github.com/jane-does-coding" },
	},
];

export const SOCIALS = [
	{ name: "LinkedIn", href: "https://www.linkedin.com/in/yevheniia-simaka" },
	{ name: "GitHub", href: "https://github.com/jane-does-coding" },
	{ name: "Instagram", href: "" }, // not known yet
];
