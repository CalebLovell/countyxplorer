import { z } from "zod";
import type { MetricStats } from "~/lib/county-data";
import { METRIC_KEYS, METRICS, type MetricKey } from "~/lib/metrics";
import type { MetricFilter } from "~/lib/scoring";

export const LAYERS = ["combined", ...METRIC_KEYS] as const;
export type Layer = (typeof LAYERS)[number];

export const layerParamsSchema = z.object({
	layer: z.enum(LAYERS).catch("combined"),
});

const enabled = z.boolean().default(true).catch(true);
const weight = z.number().int().min(1).max(5).default(3).catch(3);
const bound = z.number().optional().catch(undefined);

export const mapSearchSchema = z.object({
	county: z.number().int().positive().optional().catch(undefined),
	population: enabled,
	population_weight: weight,
	population_min: bound,
	population_max: bound,
	population_target: bound,
	age: enabled,
	age_weight: weight,
	age_min: bound,
	age_max: bound,
	age_target: bound,
	temperature: enabled,
	temperature_weight: weight,
	temperature_min: bound,
	temperature_max: bound,
	temperature_target: bound,
	home_value: enabled,
	home_value_weight: weight,
	home_value_min: bound,
	home_value_max: bound,
	home_value_target: bound,
	median_rent: enabled,
	median_rent_weight: weight,
	median_rent_min: bound,
	median_rent_max: bound,
	median_rent_target: bound,
	politics: enabled,
	politics_weight: weight,
	politics_min: bound,
	politics_max: bound,
	politics_target: bound,
});

export type MapSearch = z.infer<typeof mapSearchSchema>;
export type MapSearchInput = z.input<typeof mapSearchSchema>;

export const MAP_SEARCH_DEFAULTS = mapSearchSchema.parse({});

export const STRIPPABLE_DEFAULTS = Object.fromEntries(
	METRIC_KEYS.flatMap((key) => [
		[key, true],
		[`${key}_weight`, 3],
	]),
);

export const resetFilters = (search: MapSearch): MapSearch => ({
	...MAP_SEARCH_DEFAULTS,
	county: search.county,
});

export const metricFilterFromSearch = (
	search: MapSearch,
	key: MetricKey,
	stats: MetricStats,
): MetricFilter & { enabled: boolean } => {
	const min = search[`${key}_min`] ?? stats.min;
	const max = search[`${key}_max`] ?? stats.max;
	const target = search[`${key}_target`] ?? stats.median;
	return {
		key,
		enabled: search[key],
		weight: search[`${key}_weight`],
		min,
		max,
		target: Math.min(max, Math.max(min, target)),
	};
};

export const activeFilters = (
	search: MapSearch,
	stats: Record<MetricKey, MetricStats>,
) =>
	METRIC_KEYS.map((key) =>
		metricFilterFromSearch(search, key, stats[key]),
	).filter((filter) => filter.enabled);

export const rangeSearchPatch = (
	key: MetricKey,
	range: { min: number; max: number; target: number },
	stats: MetricStats,
) => {
	const { round } = METRICS[key];
	const min = round(range.min);
	const max = round(range.max);
	return {
		[`${key}_min`]: min <= stats.min ? undefined : min,
		[`${key}_max`]: max >= stats.max ? undefined : max,
		[`${key}_target`]: round(range.target),
	} as Partial<MapSearch>;
};

export const typicalCountySearch = (
	search: MapSearch,
	stats: Record<MetricKey, MetricStats>,
): MapSearch => {
	const next: MapSearch = { ...MAP_SEARCH_DEFAULTS, county: search.county };
	for (const key of METRIC_KEYS) {
		Object.assign(
			next,
			rangeSearchPatch(key, typicalRange(key, stats[key]), stats[key]),
		);
	}
	return next;
};

export const typicalRange = (key: MetricKey, stats: MetricStats) => {
	const { scale } = METRICS[key];
	const spread = stats.spread * 2;
	const lower =
		scale === "log" ? stats.median / 10 ** spread : stats.median - spread;
	const upper =
		scale === "log" ? stats.median * 10 ** spread : stats.median + spread;
	return {
		min: Math.max(stats.min, lower),
		max: Math.min(stats.max, upper),
		target: stats.median,
	};
};

export const fipsFromParam = (county: number | undefined) =>
	county === undefined ? undefined : String(county).padStart(5, "0");

export const countyParam = (fips: string) => Number(fips);
