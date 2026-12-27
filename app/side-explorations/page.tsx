import FontStage from "@/components/FontStage";
import Header from "@/components/Header";

const Page = () => {
	return (
		<main className="flex min-h-svh flex-col">
			<Header on="side" />
			<h1 className="mt-4 max-w-[26ch] px-4 pb-6 text-[clamp(20px,2vw,32px)] leading-[1.15] tracking-[-0.02em] text-balance md:px-6">
				I always love exploring new things, here is some of it
			</h1>
			<FontStage className="flex-1" />
		</main>
	);
};

export default Page;
