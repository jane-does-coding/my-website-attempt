export type Item = {
	name: string;
	src: string;
	/** width divided by height */
	aspect: number;
	text: string;
	url?: string;
	/** links hung under the card; an empty one shows its sign but goes nowhere yet */
	github?: string;
	demo?: string;
	details?: {
		story: string[];
		facts: [label: string, value: string][];
		photos: { src: string; alt: string }[];
	};
};

export const PROJECTS: Item[] = [
	{
		name: "Scruples",
		src: "/work/scruples-banner.png",
		aspect: 1874 / 941,
		text: "an interactive exploration about AI art ethics in a box theater style",
		github: "https://github.com/jane-does-coding/Scruples",
		demo: "https://www.aiartscruple.com",
	},
	{
		name: "Anorexia",
		src: "/work/anorexia-banner.png",
		aspect: 1874 / 941,
		text: "explorative website on what is Anorexia, and how to identify it in friends",
		// paste the addresses here once it is online
		github: "",
		demo: "",
	},
];

export const EVENTS: Item[] = [
	{
		name: "Snowglobe",
		src: "/work/eh3.png",
		aspect: 3840 / 941,
		text: "3-day hackathon at Notion HQ in SF, with 57 teenage girls from 7 different countries",
		url: "https://snowglobe.hackclub.com",
		details: {
			story: [
				"Snowglobe is Hack Club's winter flagship for girls 13 to 18. To get in, you log 50 hours of coding on your own projects.",
				"More than 1,850 girls signed up for the online part and submitted over 839 projects. Then 57 girls came to San Francisco to build together for three days.",
			],
			facts: [
				["When", "November 20 to 22, 2026"],
				["Where", "Notion HQ, San Francisco"],
				["Who", "57 girls from 7 countries"],
				["My role", "Developer, event organizer, operations and execution"],
				["Website", "Next.js, TypeScript, Tailwind, Framer Motion"],
				["For", "Hack Club"],
			],
			photos: [
				{ src: "/work/photos/snowglobe-1.jpg", alt: "Attendees holding up the Snowglobe banner" },
				{ src: "/work/photos/snowglobe-2.jpg", alt: "Everyone at Snowglobe in a group photo" },
				{ src: "/work/photos/snowglobe-3.jpg", alt: "A group of attendees out in San Francisco" },
				{ src: "/work/photos/snowglobe-4.jpg", alt: "Five people in front of the Snowglobe screen" },
			],
		},
	},
	{
		name: "Sunbeam",
		src: "/work/eh2.png",
		aspect: 3840 / 941,
		text: "1,554 girls together in 36 different cities, 495 projects made in one day",
		url: "https://sunbeam.hackclub.com",
		details: {
			story: [
				"Sunbeam was a social coding event for girls 13 to 18, held in cities all over the world on the same day. 176 organizers and 157 volunteers ran it in their own cities, with our guidance.",
				"I was the main developer on the site. I also managed the event logistics and budget, and helped each event's organizers.",
				"Afterwards, 88% of the girls who gave feedback said they made a new friend, and they rated it 8.8 out of 10.",
			],
			facts: [
				["When", "August 29, 2026"],
				["Where", "36 cities in 14 countries"],
				["Who", "1,554 girls, in person"],
				["Made", "495 projects, in 4,960 hours of coding"],
				["My role", "Developer, event organizer, operations and execution"],
				["Website", "Next.js, TypeScript, Tailwind, Framer Motion"],
				["For", "Hack Club"],
			],
			photos: [
				{ src: "/work/photos/sunbeam-1.jpg", alt: "A full hall at Sunbeam Jakarta" },
				{ src: "/work/photos/sunbeam-2.jpg", alt: "A Sunbeam team in matching shirts" },
				{ src: "/work/photos/sunbeam-3.jpg", alt: "Sunbeam San Francisco holding their painted banner" },
				{ src: "/work/photos/sunbeam-4.jpg", alt: "Four girls showing a drawing on a tablet" },
			],
		},
	},
	{
		name: "Campfire",
		src: "/work/eh1.png",
		aspect: 3840 / 941,
		text: "game jam in Utah at Redo office, 28 participants, 24+ projects made",
		url: "https://campfire.hackclub.com",
		details: {
			story: [
				"Campfire is Hack Club's winter game jam for teens 13 to 18. Ours brought 28 people together at the Redo office in Utah.",
				"Most of them had never made a programming project before. With workshops and guidance, they made 24+ projects.",
			],
			facts: [
				["When", "February 28, 2026"],
				["Where", "Redo office, Utah"],
				["Who", "28 teens"],
				["Made", "24+ projects"],
				["My role", "Event organizer"],
				["For", "Hack Club"],
			],
			photos: [
				{ src: "/work/photos/campfire-1.jpg", alt: "Playing table tennis at the office" },
				{ src: "/work/photos/campfire-2.jpg", alt: "A hand-lettered Campfire name badge" },
				{ src: "/work/photos/campfire-3.jpg", alt: "Participants working at their laptops" },
				{ src: "/work/photos/campfire-4.jpg", alt: "Two participants holding boxed keyboards" },
			],
		},
	},
];
