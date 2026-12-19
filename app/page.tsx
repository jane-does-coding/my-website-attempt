"use client";

import React, { useState } from "react";

const Page = () => {
	const [pie, setPie] = useState(false);

	return (
		<div>
			{/* <img
				src="/014.jpg"
				className="w-full h-screen z-0 fixed top-0 left-0"
				alt=""
			/> */}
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
						? "Hi, I'm not a Pie, I love baking pies through web."
						: "Hi, I'm Jane, I love creating creative experiences through web."}
				</h1>
				<section className="border-b-[0.2vh] border-neutral-200 pb-[3vh]">
					<h2 className="text-[2vh] py-[1vh] mb-[1vh]">
						{pie ? "Pies you can taste" : "Things you can experience"}
					</h2>
					<div className="grid grid-cols-2 gap-[1vw]">
						<div className="w-full  flex flex-col">
							<img
								src="/work/scruples-banner.png"
								alt=""
								className="border-[0.1vh] border-neutral-400"
							/>
							<p className="text-[1.75vh] text-stone-500 font-light px-[0vw] py-[0.5vh]">
								<span className="font-medium text-neutral-950">Scruples </span>-
								an interactive exploration about AI art ethics in a box theater
								style
							</p>
						</div>
						<div className="w-full  flex flex-col">
							<img
								src="/work/anorexia-banner.png"
								alt=""
								className="border-[0.1vh] border-neutral-400"
							/>
							<p className="text-[1.75vh] text-stone-500 font-light px-[0vw] py-[0.5vh]">
								<span className="font-medium text-neutral-950">Anorexia </span>-
								explorative website on what is Anorexia, and how to identify it
								in friends
							</p>
						</div>
						{/* <div className="w-full border-[0.1vh] border-neutral-300">
							<img src="/work/anorexia-banner.png" alt="" />
						</div> */}
					</div>
				</section>
				<section>
					<h2 className="text-[2vh] py-[1vh] mb-[1vh]">
						{pie ? "Pies people tasted" : "Events people experienced"}
					</h2>
					<div className="grid grid-cols-1 gap-[1vw]">
						<div className="w-full border-[0.1vh] border-neutral-400">
							<img src="/work/eh3.png" alt="" />
						</div>
						<div className="w-full border-[0.1vh] border-neutral-400">
							<img src="/work/eh2.png" alt="" />
						</div>
						<div className="w-full border-[0.1vh] border-neutral-400">
							<img src="/work/eh1.png" alt="" />
						</div>
					</div>
				</section>
			</div>
		</div>
	);
};

export default Page;
