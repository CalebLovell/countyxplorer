import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { toast } from "~/components/ui/toaster";
import { countyDatasetQuery } from "~/lib/county-query";
import { typicalCountySearch, typicalRange } from "~/lib/map-search";
import { METRIC_KEYS, METRICS } from "~/lib/metrics";
import { useSkeletonMinimum } from "~/lib/use-skeleton-minimum";

const route = getRouteApi("/$layer");

export function TypicalCountyCard() {
	const navigate = route.useNavigate();
	const query = useQuery(countyDatasetQuery);
	const stats = useSkeletonMinimum(query.data)?.stats;

	const apply = () => {
		if (!stats) return;
		navigate({
			to: "/$layer",
			params: { layer: "combined" },
			search: (prev) => typicalCountySearch(prev, stats),
		});
		toast.success("Applied.");
	};

	return (
		<Card
			title="Typical county"
			description="Target the median county on every filter."
		>
			<dl className="flex flex-col gap-1 text-xs">
				{METRIC_KEYS.map((key) => {
					const metric = METRICS[key];
					const range = stats && typicalRange(key, stats[key]);
					return (
						<div
							key={key}
							className="flex items-baseline justify-between gap-page"
						>
							<dt className="text-muted">{metric.label}</dt>
							<dd className="h-4 text-right text-ink tabular-nums">
								{range ? (
									<span className="animate-fade-in">
										<span className="font-semibold">
											{metric.format(range.target)}
										</span>
										<span className="text-muted">
											{" "}
											({metric.format(range.min)}–{metric.format(range.max)})
										</span>
									</span>
								) : (
									<Skeleton className="h-3 w-24" />
								)}
							</dd>
						</div>
					);
				})}
			</dl>
			<Button icon={Target} variant="primary" onClick={apply} disabled={!stats}>
				Apply to map
			</Button>
		</Card>
	);
}
