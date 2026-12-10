type TrendDirection = "up" | "down" | "neutral";

export interface MetricData {
	title: string;
	value: string;
	trend: string;
	trendDirection: TrendDirection;
}

export const metricsData: MetricData[] = [
	{
		title: "Hot Leads Today",
		value: "382",
		trend: "+18% last month",
		trendDirection: "up",
	},
	{
		title: "Pending Replies",
		value: "4",
		trend: "2 fewer than last month",
		trendDirection: "down",
	},
	{
		title: "Avg Response Time",
		value: "2m 9s",
		trend: "12% faster",
		trendDirection: "up",
	},
	{
		title: "Revenue from Chats",
		value: "$97,418",
		trend: "+8% last month",
		trendDirection: "up",
	},
];
