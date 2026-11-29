import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { useCallback, useMemo } from "react";
import { CountyMap } from "~/components/county-map";
import { MapLegend } from "~/components/map-legend";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { countyDatasetQuery } from "~/lib/county-query";
import { mapFills } from "~/lib/map-fills";
import { countyParam, fipsFromParam } from "~/lib/map-search";
import { METRIC_KEYS } from "~/lib/metrics";
import { useSkeletonMinimum } from "~/lib/use-skeleton-minimum";

const route = getRouteApi("/$layer");

export function MapCard() {
	const { layer } = route.useParams();
	const search = route.useSearch();
	const navigate = route.useNavigate();
	const query = useQuery(countyDatasetQuery);
	const dataset = useSkeletonMinimum(query.data);

	const fills = useMemo(
		() => (dataset ? mapFills(dataset, layer, search) : undefined),
		[dataset, layer, search],
	);
	const names = useMemo(
		() =>
			dataset
				? new Map(
						dataset.counties.map((county) => [
							county.fips,
							`${county.name}, ${county.state}`,
						]),
					)
				: undefined,
		[dataset],
	);
	const hasActiveFilters = METRIC_KEYS.some((key) => search[key]);

	const selectedFips = fipsFromParam(search.county);
	const selectCounty = useCallback(
		(fips: string) =>
			navigate({
				search: (prev) => ({
					...prev,
					county:
						prev.county === countyParam(fips) ? undefined : countyParam(fips),
				}),
			}),
		[navigate],
	);

	return (
		<Card className="h-full">
			<div className="relative aspect-[8/5] w-full xl:aspect-auto xl:min-h-0 xl:flex-1">
				<CountyMap
					fills={fills}
					names={names}
					selectedFips={selectedFips}
					onSelect={selectCounty}
				/>
				{query.isError && (
					<MapNotice message="The county data didn't load.">
						<Button icon={RefreshCw} onClick={() => query.refetch()}>
							Try again
						</Button>
					</MapNotice>
				)}
				{dataset?.counties.length === 0 && (
					<MapNotice message="No county data yet." />
				)}
			</div>
			<MapLegend layer={layer} hasActiveFilters={hasActiveFilters} />
		</Card>
	);
}

function MapNotice({
	message,
	children,
}: {
	message: string;
	children?: React.ReactNode;
}) {
	return (
		<div className="absolute inset-0 flex flex-col items-center justify-center gap-page rounded-md bg-white/70 text-center text-ink text-sm backdrop-blur-sm">
			<p>{message}</p>
			{children}
		</div>
	);
}
