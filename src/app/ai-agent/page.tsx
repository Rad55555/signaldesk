import Link from "next/link";
import Navbar from "@/components/Navbar";
import HowItWorks from "@/components/ai-agent/HowItWorks";
import AgentBenefits from "@/components/ai-agent/AgentBenefits";

export default function AiAgentPage() {
	return (
		<main className="min-h-screen overflow-x-clip bg-gradient-to-b from-sky-300 via-sky-100 to-slate-50">
			<Navbar />
			<section
				id="ai-agent"
				aria-labelledby="ai-agent-title"
				className="relative isolate flex items-center justify-center overflow-hidden px-5 pt-20 pb-10 sm:px-8 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14"
			>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-white/40 blur-3xl sm:left-[12%]"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -right-24 bottom-12 size-80 rounded-full bg-cyan-100/50 blur-3xl sm:right-[10%]"
				/>

				<div className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center">
					<p className="mb-6 rounded-full border border-white/60 bg-white/50 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm sm:text-sm">
						Meet your SignalDesk AI Agent
					</p>

					<h1
						id="ai-agent-title"
						className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl md:text-6xl"
					>
						Every conversation, <span className="text-slate-700">handled with intelligence.</span>
					</h1>

					<p className="mt-6 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
						Meet the AI teammate that understands your customers, drafts thoughtful replies, and keeps your business moving, so your team can focus on the conversations that matter most.
					</p>

					<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
						<Link
							href="/#get-started"
							className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-medium text-white shadow-lg shadow-slate-900/15 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
						>
							Start Free Trial
							<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
								<path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
							</svg>
						</Link>
						<Link
							href="/#demo"
							className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/70 bg-white/45 px-6 text-sm font-medium text-slate-800 shadow-sm backdrop-blur-sm transition-colors hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
						>
							<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
								<circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
								<path d="m6.8 5.7 3.5 2.3-3.5 2.3V5.7Z" fill="currentColor" />
							</svg>
							Watch Demo
						</Link>
					</div>
				</div>
			</section>
			<div className="relative z-10">
				<HowItWorks />
				<AgentBenefits />
			</div>
		</main>
	);
}
