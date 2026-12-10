const workflowSteps = [
	{
		title: "Understand Conversations",
		description:
			"Your agent reads every message in context, recognizing customer intent, sentiment, and the details that matter.",
		icon: (
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
				<path
					d="M5 5.75A2.75 2.75 0 0 1 7.75 3h8.5A2.75 2.75 0 0 1 19 5.75v7.5A2.75 2.75 0 0 1 16.25 16H11l-4.5 4v-4.25A2.75 2.75 0 0 1 5 13.25v-7.5Z"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.6"
				/>
				<path
					d="M8.5 8h7M8.5 11.5h4.5"
					stroke="currentColor"
					strokeLinecap="round"
					strokeWidth="1.6"
				/>
			</svg>
		),
	},
	{
		title: "Generate Intelligent Replies",
		description:
			"Get thoughtful, on-brand responses drafted in seconds, ready for your team to review or send.",
		icon: (
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
				<path
					d="m12 3 1.65 5.35L19 10l-5.35 1.65L12 17l-1.65-5.35L5 10l5.35-1.65L12 3Z"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.6"
				/>
				<path
					d="m19 15 .85 2.15L22 18l-2.15.85L19 21l-.85-2.15L16 18l2.15-.85L19 15Z"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.4"
				/>
			</svg>
		),
	},
	{
		title: "Take Action and Follow Up",
		description:
			"Keep momentum going with timely follow-ups and helpful next steps, so no promising lead gets missed.",
		icon: (
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
				<path
					d="M12 3.5 19 6v5.25c0 4.25-2.8 7.4-7 9.25-4.2-1.85-7-5-7-9.25V6l7-2.5Z"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.6"
				/>
				<path
					d="m9 12 2 2 4-4"
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="1.6"
				/>
			</svg>
		),
	},
] as const;

export default function HowItWorks() {
	return (
		<section
			aria-labelledby="how-it-works-title"
			className="px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24 lg:pt-14"
		>
			<div className="mx-auto w-full max-w-6xl">
				<header className="mx-auto max-w-2xl text-center">
					<p className="text-sm font-semibold text-sky-700">A smarter way to work</p>
					<h2
						id="how-it-works-title"
						className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl"
					>
						How Your AI Agent Works
					</h2>
					<p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
						From the first message to the next best action, your AI agent helps every customer conversation move forward.
					</p>
				</header>

				<div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
					{workflowSteps.map((step, index) => (
						<article
							key={step.title}
							className="rounded-2xl border border-white/80 bg-white/80 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm sm:p-7"
						>
							<div className="flex size-12 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
								{step.icon}
							</div>
							<p className="mt-6 text-xs font-semibold uppercase text-slate-400">
								Step {index + 1}
							</p>
							<h3 className="mt-2 text-lg font-semibold text-slate-950">
								{step.title}
							</h3>
							<p className="mt-3 text-sm leading-6 text-slate-600">
								{step.description}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
