import { useQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { X } from "lucide-react";
import { CountyPicker } from "~/components/county-picker";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import type { County } from "~/lib/county-data";
import { countyDatasetQuery } from "~/lib/county-query";
import { countyParam, fipsFromParam } from "~/lib/map-search";
import { METRIC_KEYS, METRICS } from "~/lib/metrics";
import { useSkeletonMinimum } from "~/lib/use-skeleton-minimum";

const route = getRouteApi("/$layer");

export function CountyDetailCard() {
	const { county: countyId } = route.useSearch();
	const navigate = route.useNavigate();
	const query = useQuery(countyDatasetQuery);
	const dataset = useSkeletonMinimum(query.data);
	const fips = fipsFromParam(countyId);
	const county = fips
		? dataset?.counties.find((candidate) => candidate.fips === fips)
		: undefined;

	const selectCounty = (next: string | undefined) =>
		navigate({
			search: (prev) => ({
				...prev,
				county: next === undefined ? undefined : countyParam(next),
			}),
		});

	return (
		<Card
			title={
				county ? (
					<span className="animate-fade-in">{county.name}</span>
				) : (
					"County details"
				)
			}
			description={county?.state ?? (fips ? " " : undefined)}
			action={
				fips && (
					<Button
						icon={X}
						variant="ghost"
						iconOnly
						onClick={() => selectCounty(undefined)}
					>
						Clear selection
					</Button>
				)
			}
		>
			<CountyPicker counties={dataset?.counties} onPick={selectCounty} />
			{!fips && (
				<p className="text-muted text-xs">
					Pick a county on the map or search for one.
				</p>
			)}
			{fips && !dataset && <CountyFacts county={undefined} />}
			{fips && dataset && !county && (
				<p className="text-muted text-xs">That county isn't in the data.</p>
			)}
			{county && <CountyFacts county={county} />}
		</Card>
	);
}

function CountyFacts({ county }: { county: County | undefined }) {
	return (
		<dl className="flex flex-col gap-1 text-xs">
			{METRIC_KEYS.map((key) => (
				<div key={key} className="flex items-baseline justify-between gap-page">
					<dt className="text-muted">{METRICS[key].label}</dt>
					<dd className="h-4 text-right font-semibold text-ink tabular-nums">
						{county ? (
							<span className="animate-fade-in">
								{key === "politics"
									? `${county.values.politics.toFixed(1)}% R · ${county.democratShare.toFixed(1)}% D`
									: METRICS[key].format(county.values[key])}
								{county.estimated.includes(key) && (
									<span className="ml-1 font-normal text-muted">est.</span>
								)}
							</span>
						) : (
							<Skeleton className="h-3 w-16" />
						)}
					</dd>
				</div>
			))}
		</dl>
	);
}
