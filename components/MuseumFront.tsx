/**
 * The words and links on the front of the painted museum. The building itself
 * is part of /art/street.webp; this lies over it, in the same 110 by 66 space.
 */

const Banner = ({ x, href, children }: { x: number; href: string; children: string }) => (
	<a href={href} className="group outline-offset-2">
		<path
			d={`M${x - 4} 27v24l4 -2.4l4 2.4v-24z`}
			className="fill-white/0 transition-colors duration-200 group-hover:fill-white/25"
		/>
		<text
			transform={`translate(${x + 1.35} 46.6) rotate(-90)`}
			fontSize={5.2}
			className="font-title fill-[#ffe9b0]"
		>
			{children}
		</text>
	</a>
);

const MuseumFront = ({ className }: { className?: string }) => (
	<svg viewBox="0 0 110 66" className={className} role="group" aria-label="Museum entrance">
		<Banner x={17} href="#projects">
			Projects
		</Banner>
		<Banner x={35} href="#events">
			Events
		</Banner>
		<Banner x={93} href="#fonts">
			Fonts
		</Banner>
		<text
			x={55}
			y={11.6}
			textAnchor="middle"
			fontSize={7.4}
			className="font-title fill-wine"
		>
			Jane
		</text>
	</svg>
);

export default MuseumFront;
