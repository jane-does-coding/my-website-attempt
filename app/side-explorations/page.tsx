"use client";
import React, { useState } from "react";
import localFont from "next/font/local";

const leakingInk = localFont({ src: "../fonts/Leakingink-Regular.ttf" });
const writtenScribble = localFont({ src: "../fonts/Writtenscribble-Regular.ttf" });
const jnae = localFont({ src: "../fonts/Jnae-Regular.ttf" });
const washingMachine = localFont({ src: "../fonts/Washingmachine-Regular.ttf" });

const FONTS = [
	{ name: "Leaking Ink", font: leakingInk },
	{ name: "Written Scribble", font: writtenScribble },
	{ name: "Jnae", font: jnae },
	{ name: "Washing Machine", font: washingMachine },
];

const Page = () => {
	const [pie, setPie] = useState(false);

	return (
		<div>
			<div className=" w-[50vw] mx-auto flex-col justify-between items-center pb-[3vh]">
				<button
					type="button"
					role="switch"
					aria-checked={pie}
					aria-label="Pie"
					onClick={() => setPie(!pie)}
					className={`fixed top-[1.5vh] left-[1.5vh] h-[2.4vh] w-[4.2vh] rounded-full transition-colors ${pie ? "bg-black" : "bg-neutral-200"}`}
				>
					<span
						className={`absolute top-[0.3vh] left-[0.3vh] h-[1.8vh] w-[1.8vh] rounded-full bg-white transition-transform ${pie ? "translate-x-[1.8vh]" : ""}`}
					/>
				</button>

				<div className="border-b-[0.2vh] border-neutral-200 py-[2vh] w-[50vw] mx-auto flex justify-between items-center">
					<h1 className="text-[2vh]">
						{pie ? "Hi, I'm not a Pie!" : "Hi, I'm Jane!"}
					</h1>
					<div className="flex gap-[1vw]">
						<a href="">{pie ? "Classic Pies" : "Work"}</a>
						<a href="">{pie ? "Yummy Pies!" : "Events"}</a>
						<a href="/side-explorations">
							{pie ? "Pie Pieces" : "Side Explorations"}
						</a>
						<a href="">{pie ? "Pie Recipes" : "Blog"}</a>
					</div>
				</div>

				<h1 className="text-[3vh] mt-[2vh] pb-[2vh] border-b-[0.2vh] border-neutral-200">
					{pie
						? "I always love trying new recipes, here are some bakes"
						: "I always love exploring new things, here is some of it"}
				</h1>
				<section className="border-b-[0.2vh] border-neutral-200 pb-[3vh]">
					<h2 className="text-[2vh] py-[1vh] mb-[1vh]">
						{pie ? "Cupcakes I've made" : "Fonts I've made"}
					</h2>
					<div className="grid grid-cols-1 gap-[1vw]">
						{FONTS.map(({ name, font }) => (
							<div key={name} className="w-full flex flex-col">
								<div
									className={`${font.className} border-[0.1vh] border-neutral-400 px-[2vw] py-[3vh]`}
								>
									<p className="text-[7vh] leading-none">{name}</p>
									<p className="text-[3.5vh] mt-[1.5vh]">
										{pie
											? "The quick brown pie jumps over the lazy cupcake"
											: "The quick brown fox jumps over the lazy dog"}
									</p>
									<p className="text-[3vh] mt-[1vh] break-all">
										ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
									</p>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	);
};

export default Page;
