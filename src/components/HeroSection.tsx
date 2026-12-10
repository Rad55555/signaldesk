import Link from "next/link";

export default function HeroSection() {
	return (
		<section
			aria-labelledby="hero-title"
			className="relative isolate flex min-h-[620px] w-full items-center justify-center overflow-hidden px-5 py-20 sm:min-h-[680px] sm:px-8 sm:py-24"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-white/35 blur-3xl sm:left-[8%] sm:top-16"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-28 top-40 size-80 rounded-full bg-cyan-100/45 blur-3xl sm:right-[10%] sm:top-24"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-72 w-[min(90%,64rem)] -translate-x-1/2 rounded-[50%] bg-white/55 blur-3xl"
			/>

			<div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
				<p className="mb-5 rounded-full border border-white/60 bg-white/45 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm sm:mb-6 sm:text-sm">
					AI-Powered Business Platform
				</p>

				<h1
					id="hero-title"
					className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl md:text-6xl"
				>
					Manage Your Business
					<br className="hidden sm:block" />{" "}
					<span className="text-slate-700">
						With Smarter <em className="font-serif font-medium">AI Automation</em>
					</span>
				</h1>

				<p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:mt-6 sm:text-lg sm:leading-8">
					Manage leads, automate replies, track analytics, and scale your
					workflow with an AI-powered business management platform.
				</p>

				<div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center">
					<Link
						href="#get-started"
						className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-medium text-white shadow-lg shadow-slate-900/15 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
					>
						<span aria-hidden="true">»</span>
						Start Free Trial
					</Link>
					<Link
						href="#demo"
						className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/70 bg-white/45 px-6 text-sm font-medium text-slate-800 shadow-sm backdrop-blur-sm transition-colors hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
					>
						<svg
							aria-hidden="true"
							viewBox="0 0 16 16"
							fill="none"
							className="size-4"
						>
							<circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
							<path d="m6.8 5.7 3.5 2.3-3.5 2.3V5.7Z" fill="currentColor" />
						</svg>
						Watch Demo
					</Link>
				</div>
			</div>
		</section>
	);
}
