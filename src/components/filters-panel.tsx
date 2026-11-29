import { useQuery } from "@tanstack/react-query";
import { getRouteApi, Link } from "@tanstack/react-router";
import { Map as MapIcon, RotateCcw } from "lucide-react";
import { MetricFilterCard } from "~/components/metric-filter-card";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { toast } from "~/components/ui/toaster";
import { countyDatasetQuery } from "~/lib/county-query";
import {
	metricFilterFromSearch,
	rangeSearchPatch,
	resetFilters,
} from "~/lib/map-search";
import { METRIC_KEYS } from "~/lib/metrics";
import { useSkeletonMinimum } from "~/lib/use-skeleton-minimum";

const route = getRouteApi("/$layer");

export function FiltersPanel() {
	const { layer } = route.useParams();
	const search = route.useSearch();
	const navigate = route.useNavigate();
	const query = useQuery(countyDatasetQuery);
	const stats = useSkeletonMinimum(query.data)?.stats;

	const reset = () => {
		navigate({ search: resetFilters });
		toast.success("Filters reset.");
	};

	return (
		<>
			<Card
				title="Find similar counties"
				description="Set a target for each filter. Darker counties match better."
				action={
					<Button icon={RotateCcw} onClick={reset}>
						Reset
					</Button>
				}
			>
				{layer !== "combined" && (
					<Link
						to="/$layer"
						params={{ layer: "combined" }}
						search={(prev) => prev}
						className="flex h-control items-center gap-1.5 rounded-md bg-accent-soft px-3 font-medium text-indigo-900 text-xs hover:bg-indigo-200"
					>
						<MapIcon aria-hidden className="size-4" />
						Filters apply to the Combined map
					</Link>
				)}
			</Card>
			{METRIC_KEYS.map((key) => (
				<MetricFilterCard
					key={key}
					metricKey={key}
					enabled={search[key]}
					weight={search[`${key}_weight`]}
					stats={stats?.[key]}
					filter={stats && metricFilterFromSearch(search, key, stats[key])}
					onToggle={(enabled) =>
						navigate({ search: (prev) => ({ ...prev, [key]: enabled }) })
					}
					onWeightChange={(weight) =>
						navigate({
							search: (prev) => ({ ...prev, [`${key}_weight`]: weight }),
							replace: true,
						})
					}
					onRangeChange={(range) =>
						stats &&
						navigate({
							search: (prev) => ({
								...prev,
								...rangeSearchPatch(key, range, stats[key]),
							}),
							replace: true,
						})
					}
				/>
			))}
		</>
	);
}
