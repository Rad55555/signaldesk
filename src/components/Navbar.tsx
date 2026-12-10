import Link from "next/link";

const navigationLinks = [
	{ label: "Home", href: "/" },
	{ label: "AI Agent", href: "#ai-agent" },
	{ label: "Features", href: "#features" },
	{ label: "Industries", href: "#industries" },
	{ label: "Pricing", href: "#pricing" },
] as const;

export default function Navbar() {
	return (
		<header className="w-full px-5 pt-5 sm:px-8">
			<div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-y-4 sm:grid-cols-[1fr_auto_1fr]">
				<Link
					href="/"
					aria-label="SignalDesk home"
					className="inline-flex items-center gap-2.5 justify-self-start rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
				>
					<span className="flex size-9 items-center justify-center rounded-xl bg-black text-white">
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							fill="none"
							className="size-5"
						>
							<path
								d="M17.9 7.1a7.3 7.3 0 1 0 .4 9.8"
								stroke="currentColor"
								strokeLinecap="round"
								strokeWidth="1.5"
							/>
							<path
								d="M15.3 9.4a4.1 4.1 0 1 0 .2 5.2"
								stroke="currentColor"
								strokeLinecap="round"
								strokeWidth="1.5"
							/>
							<path
								d="m11.2 13.2 4.1-3.1"
								stroke="currentColor"
								strokeLinecap="round"
								strokeWidth="1.5"
							/>
							<circle cx="10.8" cy="13.5" r="1.5" fill="currentColor" />
						</svg>
					</span>
					<span className="text-[15px] font-semibold tracking-tight text-slate-950">
						SignalDesk
					</span>
				</Link>

				<nav
					aria-label="Main navigation"
					className="col-span-2 row-start-2 flex w-full flex-wrap items-center justify-center gap-1 rounded-full border border-white/50 bg-white/35 p-1 backdrop-blur-md sm:col-span-1 sm:row-auto sm:w-auto sm:justify-self-center"
				>
					{navigationLinks.map(({ label, href }) => (
						<Link
							key={label}
							href={href}
							className="rounded-full px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-white/70 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
						>
							{label}
						</Link>
					))}
				</nav>

				<Link
					href="#get-started"
					className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-black px-4 text-xs font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 justify-self-end"
				>
					Try Now
					<svg
						aria-hidden="true"
						viewBox="0 0 16 16"
						fill="none"
						className="size-3.5"
					>
						<path
							d="M4 12 12 4M5 4h7v7"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="1.5"
						/>
					</svg>
				</Link>
			</div>
		</header>
	);
}
