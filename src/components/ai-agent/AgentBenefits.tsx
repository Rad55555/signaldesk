type ConversationRole = "customer" | "agent";

interface ConversationMessage {
	role: ConversationRole;
	content: string;
}

const benefits = [
	"Faster customer responses",
	"Automated lead follow-ups",
	"Reduced manual workload",
	"Consistent customer experience",
];

const conversationMessages: ConversationMessage[] = [
	{
		role: "customer",
		content: "Hi! Can I schedule a product demo?",
	},
	{
		role: "agent",
		content: "Absolutely! What day and time work best for you?",
	},
];

export default function AgentBenefits() {
	return (
		<section
			aria-labelledby="agent-benefits-title"
			className="px-5 py-16 sm:px-8 sm:py-20"
		>
			<div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
				<div>
					<p className="text-sm font-semibold text-sky-700">
						Built for growing businesses
					</p>
					<h2
						id="agent-benefits-title"
						className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl"
					>
						Less manual work. More meaningful conversations.
					</h2>
					<p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
						Empower your team with intelligent automation that makes every customer interaction more helpful.
					</p>

					<ul className="mt-7 space-y-4 sm:mt-8 sm:space-y-5">
						{benefits.map((benefit) => (
							<li
								key={benefit}
								className="flex items-start gap-3 text-base leading-7 text-slate-800 sm:text-lg"
							>
								<svg
									aria-hidden="true"
									viewBox="0 0 24 24"
									fill="none"
									className="mt-1 size-5 shrink-0 text-emerald-700"
								>
									<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
									<path
										d="m8 12.2 2.5 2.5 5.5-5.8"
										stroke="currentColor"
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="1.7"
									/>
								</svg>
								<span>{benefit}</span>
							</li>
						))}
					</ul>
				</div>

				<article
					aria-label="Example AI assistant conversation"
					className="rounded-3xl bg-sky-100 p-5 sm:p-7 lg:p-8"
				>
					<header className="flex items-center gap-3 border-b border-sky-200 pb-5">
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							fill="none"
							className="size-6 shrink-0 text-sky-700"
						>
							<path
								d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="1.7"
							/>
							<path
								d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="1.5"
							/>
						</svg>
						<h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">
							AI Assistant
						</h3>
					</header>

					<ul
						aria-label="Example conversation messages"
						className="mt-6 space-y-4"
					>
						{conversationMessages.map((message, index) => {
							const isAgentMessage = message.role === "agent";

							return (
								<li
									key={`${message.role}-${index}`}
									className={`rounded-2xl p-4 sm:p-5 ${
										isAgentMessage ? "bg-sky-200" : "bg-white"
									}`}
								>
									<p className="text-sm font-medium text-slate-500">
										{isAgentMessage ? "AI-generated response" : "Customer"}
									</p>
									<p className="mt-1 text-base leading-7 text-slate-950 sm:text-lg">
										{message.content}
									</p>
								</li>
							);
						})}
					</ul>

					<p className="mt-5 flex items-center gap-3 text-sm text-slate-600 sm:text-base">
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							fill="none"
							className="size-5 shrink-0 text-emerald-700"
						>
							<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
							<path
								d="m8 12.2 2.5 2.5 5.5-5.8"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="1.7"
							/>
						</svg>
						<span>Reply ready for review</span>
					</p>
				</article>
			</div>
		</section>
	);
}
