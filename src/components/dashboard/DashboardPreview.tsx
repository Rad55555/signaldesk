import MetricCard from "@/components/dashboard/MetricCard";
import DashboardTabs from "@/components/dashboard/DashboardTabs";
import { metricsData } from "@/components/dashboard/dashboardData";

export default function DashboardPreview() {
    return (
        <section
            aria-labelledby="dashboard-preview-title"
            className="mx-auto w-full max-w-6xl rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.28)] backdrop-blur sm:rounded-3xl sm:p-6 lg:p-8"
        >
            <header className="flex flex-col gap-6">
                <DashboardTabs activeTab="overview" />

                <div>
                    <h2
                        id="dashboard-preview-title"
                        className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
                    >
                        Business Overview
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                        Real-time insights from your customer conversations.
                    </p>
                </div>
            </header>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
                {metricsData.map((metric) => (
                    <MetricCard
                        key={metric.title}
                        title={metric.title}
                        value={metric.value}
                        trend={metric.trend}
                        trendDirection={metric.trendDirection}
                    />
                ))}
            </div>
        </section>
    );
}
