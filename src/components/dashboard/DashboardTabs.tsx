const dashboardTabs = [
	{ label: "Overview", identifier: "overview" },
	{ label: "Inbox", identifier: "inbox" },
	{ label: "Leads", identifier: "leads" },
	{ label: "Analytics", identifier: "analytics" },
	{ label: "Automations", identifier: "automations" },
] as const;

type DashboardTabId = (typeof dashboardTabs)[number]["identifier"];

type DashboardTabsProps = {
	activeTab?: DashboardTabId;
};

export default function DashboardTabs({
	activeTab = "overview",
}: DashboardTabsProps) {
	return (
		<nav aria-label="Dashboard sections" className="min-w-0 overflow-x-auto">
			<div role="tablist" className="flex w-max min-w-full items-center gap-1">
				{dashboardTabs.map(({ label, identifier }) => {
					const isActive = identifier === activeTab;

					return (
						<button
							key={identifier}
							id={`dashboard-tab-${identifier}`}
							type="button"
							role="tab"
							aria-selected={isActive}
							className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 sm:px-4 ${
								isActive
									? "bg-black text-white"
									: "bg-white text-slate-700 hover:bg-slate-100"
							}`}
						>
							{label}
						</button>
					);
				})}
			</div>
		</nav>
	);
}
