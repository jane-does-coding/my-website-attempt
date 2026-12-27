import Header from "@/components/Header";
import Walk from "@/components/Walk";
import Welcome from "@/components/Welcome";
import { EVENTS, PROJECTS } from "./work";

const Page = () => {
	return (
		<main>
			<Walk projects={PROJECTS} events={EVENTS}>
				<Header on="museum" />
			</Walk>
			<Welcome />
		</main>
	);
};

export default Page;
