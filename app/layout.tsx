import type { Metadata, Viewport } from "next";
import { Alegreya, Almendra } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const ui = Alegreya({ subsets: ["latin"], variable: "--font-ui" });
const title = Almendra({ subsets: ["latin"], weight: "400", variable: "--font-almendra" });

export const metadata: Metadata = {
	title: "Jenny Simaka",
	description:
		"Creative engineer and designer at Hack Club, building websites for events that get teenage girls into coding.",
	authors: [{ name: "Yevheniia Simaka" }],
	openGraph: {
		title: "Jenny Simaka",
		description: "Creative engineer and designer at Hack Club.",
		images: ["/work/snowglobe.jpg"],
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#f1f1ef",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" data-scroll-behavior="smooth" className={`${ui.variable} ${title.variable}`}>
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
