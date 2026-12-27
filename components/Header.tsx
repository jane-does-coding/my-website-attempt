import Link from "next/link";

/** `on` is the page it is on: the museum, the simple site or the side explorations. */
const Header = ({ on }: { on: "museum" | "simple" | "side" }) => {
	const home = on === "simple" ? "/simple" : "/";
	const item = "inked py-2.5 hover:text-wine aria-[current]:text-wine";
	return (
		<header className="font-title relative z-10 flex flex-col items-start justify-between gap-1.5 px-3 pt-3 text-[17px] leading-tight text-umber md:flex-row md:px-6 md:pt-4 md:text-[20px]">
			<div className="flex gap-2 md:gap-3">
				<div className="plaque px-4 md:px-5">
					<Link href={`${home}#home`} className={`${item} block whitespace-nowrap`}>
						Hi, I&apos;m Jane!
					</Link>
				</div>
				{on !== "side" && (
					<div className="plaque px-4 md:px-5">
						<Link
							href={on === "simple" ? "/#home" : "/simple"}
							className={`${item} block whitespace-nowrap`}
						>
							{on === "simple" ? "Walk the museum" : "Simple version"}
						</Link>
					</div>
				)}
			</div>
			<nav className="plaque flex gap-x-2.5 px-3 text-[15.5px] whitespace-nowrap md:gap-x-7 md:px-6 md:text-[20px]">
				<Link href={`${home}#about`} className={item}>
					About
				</Link>
				<Link href={`${home}#projects`} className={item}>
					Projects
				</Link>
				<Link href={`${home}#events`} className={item}>
					Events
				</Link>
				{on === "simple" ? (
					<Link href="/simple#fonts" className={item}>
						Fonts
					</Link>
				) : (
					<>
						<Link
							href="/side-explorations"
							aria-current={on === "side" ? "page" : undefined}
							className={item}
						>
							Side Explorations
						</Link>
						<a href="" className={item}>
							Blog
						</a>
					</>
				)}
			</nav>
		</header>
	);
};

export default Header;
