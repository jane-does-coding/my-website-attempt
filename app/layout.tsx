import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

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
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
