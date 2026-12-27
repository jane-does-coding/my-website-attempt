/** Words that soak into the paper one after another. The look is in globals.css. */
const Appear = ({ children }: { children: string }) =>
	children.split(" ").map((word, i) => (
		<span key={i}>
			{i > 0 && " "}
			<span className="appear" style={{ animationDelay: `${0.35 + i * 0.13}s` }}>
				{word}
			</span>
		</span>
	));

export default Appear;
