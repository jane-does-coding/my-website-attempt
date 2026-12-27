import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT } from "@/app/about";
import { FONTS } from "@/app/fonts";
import { EVENTS, type Item, PROJECTS } from "@/app/work";
import Appear from "@/components/Appear";
import Doll from "@/components/Doll";
import Frame from "@/components/Frame";
import Header from "@/components/Header";
import { art, u } from "@/components/place";

export const metadata: Metadata = { title: "Jenny Simaka, the simple version" };

const Facts = ({ facts }: { facts: [label: string, value: string][] }) => (
	<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
		{facts.map(([name, value]) => (
			<div key={name} className="contents">
				<dt className="text-rust italic">{name}</dt>
				<dd>{value}</dd>
			</div>
		))}
	</dl>
);

const Out = ({ href, label, children }: { href?: string; label?: string; children: React.ReactNode }) => (
	<a
		href={href || undefined}
		target="_blank"
		rel="noreferrer"
		aria-label={label}
		className="inked inked-on self-start py-1 font-medium"
	>
		{children}
	</a>
);

const Section = ({
	id,
	title,
	colour,
	children,
}: {
	id: string;
	title: string;
	colour: string;
	children: React.ReactNode;
}) => (
	<section id={id} className="mx-auto max-w-5xl scroll-mt-6 px-5 pt-16 md:px-8 md:pt-24">
		<h2 className={`font-title mb-8 text-[40px] leading-none md:mb-10 md:text-[52px] ${colour}`}>
			{title}
		</h2>
		{children}
	</section>
);

const Banner = ({ item, wide = false }: { item: Item; wide?: boolean }) => (
	<div className="@container relative" style={{ aspectRatio: item.aspect }}>
		<Image
			src={item.src}
			alt={`${item.name} banner`}
			fill
			sizes={wide ? "(min-width: 1024px) 60rem, 100vw" : "(min-width: 768px) 30rem, 100vw"}
			className="bg-[#fbeccb]"
		/>
		{wide ? (
			<Frame name="frame-banner" w={97.94} h={24} m={2.6} />
		) : (
			<>
				<Frame name="frame" w={55.76} h={28} m={4.6} />
				<span
					aria-hidden
					className="font-title absolute top-[109.3%] left-1/2 -translate-1/2 text-[4.1cqw] leading-none whitespace-nowrap"
				>
					{item.name}
				</span>
			</>
		)}
	</div>
);

/** The street in front of the museum, standing still. */
const Scene = () => (
	<div aria-hidden className="absolute inset-0 -z-10 overflow-clip bg-cover bg-bottom" style={{ backgroundImage: art("sky") }}>
		{[0, 1, 2, 3, 4, 5].map((i) =>
			[0, 1].map((layer) => (
				<div
					key={`${i}${layer}`}
					className="absolute bg-size-[100%_100%]"
					style={{
						left: u(i * 72 - 30),
						bottom: u(9),
						width: u(86),
						height: u(38),
						backgroundImage: art(`tree-low-${layer}`),
					}}
				/>
			)),
		)}
		<div
			className="absolute inset-x-0 bg-size-[calc(var(--u)*160)_calc(var(--u)*16)]"
			style={{ bottom: u(14), height: u(13), backgroundImage: art("garden-wall") }}
		/>
		<div className="absolute inset-x-0 bottom-0 overflow-clip [perspective-origin:50%_calc(var(--u)*-40)] [perspective:calc(var(--u)*100)]" style={{ height: u(14) }}>
			<div
				className="absolute top-0 -left-1/2 h-[calc(var(--u)*60)] w-[200%] origin-top rotate-x-90 bg-size-[calc(var(--u)*150)_calc(var(--u)*60)]"
				style={{ backgroundImage: art("floor-street") }}
			/>
			<div className="absolute inset-x-0 top-0 h-[calc(var(--u)*5)] bg-linear-to-b from-[#3a0f22]/50 to-transparent" />
		</div>
		<div className="absolute right-[max(1.25rem,calc(50%-30rem))]" style={{ bottom: 0, width: u(56), height: u(50) }}>
			{[0, 1, 2].map((layer) => (
				<div
					key={layer}
					className="absolute right-0 bg-size-[100%_100%]"
					style={{ bottom: u(11), width: u(50), height: u(19), backgroundImage: art(`bed-${layer}`) }}
				/>
			))}
			<Doll className="absolute right-[34%] h-[calc(var(--u)*36)] w-auto overflow-visible" style={{ bottom: u(8) }} />
		</div>
	</div>
);

const Page = () => {
	return (
		<main className="min-h-svh bg-cream pb-20 text-[18px] leading-snug text-umber md:pb-28">
			<div
				id="home"
				className="relative isolate flex h-[max(34rem,70svh)] flex-col [--u:4.6px] md:h-[max(32rem,66svh)] md:[--u:6px]"
			>
				<Scene />
				<Header on="simple" />
				<div className="mx-auto w-full max-w-5xl px-5 pt-8 md:px-8 md:pt-14">
					<h1 className="font-title max-w-[17ch] text-balance text-[36px] leading-none text-wine md:max-w-[24ch] md:text-[56px]">
						<Appear>{"Hi, I'm Jane, I love creating creative experiences through web."}</Appear>
					</h1>
				</div>
			</div>

			<Section id="about" title="About me" colour="text-pine">
				<div className="grid gap-10 md:grid-cols-3">
					{ABOUT.map(({ title, text, facts, link }) => (
						<div key={title} className="flex flex-col gap-3">
							<h3 className="font-title text-[28px] leading-none text-pine">{title}</h3>
							{text.map((t) => (
								<p key={t} className="text-pretty">
									{t.replace("my own fonts.", "my own fonts. They're at the end of this page.")}
								</p>
							))}
							{facts && <Facts facts={facts} />}
							{link && (
								<div className="flex text-pine">
									<Out href={link.href}>{link.text}</Out>
								</div>
							)}
						</div>
					))}
				</div>
			</Section>

			<Section id="projects" title="Things you can experience" colour="text-wine">
				<div className="grid gap-14 px-3 pt-4 md:grid-cols-2 md:gap-16 md:px-5">
					{PROJECTS.map((item) => (
						<article key={item.name} className="flex flex-col gap-3">
							<Banner item={item} />
							<h3 className="font-title mt-8 text-[32px] leading-none text-wine">{item.name}</h3>
							<p className="text-pretty">{item.text}</p>
							<div className="flex gap-6 text-wine">
								<Out href={item.github} label={`${item.name}: GitHub`}>
									GitHub
								</Out>
								<Out href={item.demo} label={`${item.name}: Live demo`}>
									Live demo
								</Out>
							</div>
						</article>
					))}
				</div>
			</Section>

			<Section id="events" title="Events people experienced" colour="text-plum">
				<div className="flex flex-col gap-16 px-3 pt-3 md:gap-20 md:px-5">
					{EVENTS.map((item) => (
						<article key={item.name}>
							<Banner item={item} wide />
							<div className="mt-9 grid gap-x-12 gap-y-5 md:mt-11 md:grid-cols-2">
								<div className="flex flex-col gap-3">
									<h3 className="font-title text-[32px] leading-none text-plum">{item.name}</h3>
									{item.details?.story.map((t) => (
										<p key={t} className="text-pretty">
											{t}
										</p>
									))}
								</div>
								<div className="flex flex-col gap-3 text-plum">
									<div className="text-umber">
										<Facts facts={item.details?.facts ?? []} />
									</div>
									<Out href={item.url}>Visit {item.name}</Out>
								</div>
							</div>
						</article>
					))}
				</div>
			</Section>

			<Section id="fonts" title="Fonts I've made" colour="text-pine">
				<ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
					{FONTS.map(({ name, font }) => (
						<li key={name} className={`${font.className} text-[40px] leading-tight whitespace-nowrap md:text-[54px]`}>
							{name}
						</li>
					))}
				</ul>
			</Section>
		</main>
	);
};

export default Page;
