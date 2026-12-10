import Link from "next/link";

export interface CTASectionProps {
	title: string;
	description: string;
	eyebrow?: string;
	primaryButtonText?: string;
	primaryButtonHref?: string;
	secondaryButtonText?: string;
	secondaryButtonHref?: string;
}

export default function CTASection({
	title,
	description,
	eyebrow,
	primaryButtonText = "Start Free Trial",
	primaryButtonHref = "/#get-started",
	secondaryButtonText,
	secondaryButtonHref,
}: CTASectionProps) {
	const showSecondaryButton = Boolean(secondaryButtonText && secondaryButtonHref);

	return (
		<section
			aria-labelledby="cta-section-title"
			className="mx-5 my-12 overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-16 text-center sm:mx-8 sm:px-8 sm:py-20 lg:mx-auto lg:max-w-6xl"
		>
			<div className="mx-auto max-w-4xl">
				{eyebrow ? (
					<p className="text-sm font-semibold uppercase tracking-[0.08em] text-sky-300 sm:text-base">
						{eyebrow}
					</p>
				) : null}

				<h2
					id="cta-section-title"
					className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
				>
					{title}
				</h2>

				<p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
					{description}
				</p>

				<div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
					<Link
						href={primaryButtonHref}
						className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
					>
						{primaryButtonText}
						<svg
							aria-hidden="true"
							viewBox="0 0 16 16"
							fill="none"
							className="size-4"
						>
							<path
								d="M3 8h10M9 4l4 4-4 4"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="1.5"
							/>
						</svg>
					</Link>

					{showSecondaryButton ? (
						<Link
							href={secondaryButtonHref!}
							className="inline-flex min-h-12 items-center justify-center rounded-full border border-sky-300/70 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
						>
							{secondaryButtonText}
						</Link>
					) : null}
				</div>
			</div>
		</section>
	);
}
