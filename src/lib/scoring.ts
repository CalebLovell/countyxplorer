import type { County, MetricStats } from "~/lib/county-data";
import {
	METRICS,
	type MetricKey,
	type MetricScale,
	toScale,
} from "~/lib/metrics";

export const PALETTE_SIZE = 9;
export const HISTOGRAM_BINS = 30;

export const SIMILARITY_PALETTE = [
	"#173B53",
	"#205274",
	"#3280b5",
	"#49b7c2",
	"#85ccbb",
	"#cae9b5",
	"#feffcf",
	"#feffe0",
	"#ffffff",
] as const;

export const OUTSIDE_RANGE_FILL = "#d4d4d8";
export const NO_DATA_FILL = "#e4e4e7";

export type MetricFilter = {
	key: MetricKey;
	weight: number;
	min: number;
	max: number;
	target: number;
};

const sorted = (values: number[]) => [...values].sort((a, b) => a - b);

const quantileOf = (ascending: number[], fraction: number) => {
	const index = fraction * (ascending.length - 1);
	const lower = Math.floor(index);
	const upper = Math.ceil(index);
	const weight = index - lower;
	return ascending[lower] * (1 - weight) + ascending[upper] * weight;
};

const standardDeviation = (values: number[]) => {
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance =
		values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	return Math.sqrt(variance);
};

export const histogramBin = (
	scaledValue: number,
	scaledMin: number,
	scaledMax: number,
) => {
	const width = (scaledMax - scaledMin) / HISTOGRAM_BINS || 1;
	return Math.min(
		HISTOGRAM_BINS - 1,
		Math.max(0, Math.floor((scaledValue - scaledMin) / width)),
	);
};

export const computeStats = (
	values: number[],
	scale: MetricScale,
): MetricStats => {
	const ascending = sorted(values);
	const min = ascending[0];
	const max = ascending[ascending.length - 1];
	const scaled = values.map((value) => toScale(scale, value));
	const scaledMin = toScale(scale, min);
	const scaledMax = toScale(scale, max);
	const histogram = Array<number>(HISTOGRAM_BINS).fill(0);
	for (const value of scaled) {
		histogram[histogramBin(value, scaledMin, scaledMax)]++;
	}
	return {
		min,
		max,
		median: quantileOf(ascending, 0.5),
		spread: standardDeviation(scaled) / 2 || 1,
		quantiles: Array.from({ length: PALETTE_SIZE - 1 }, (_, i) =>
			quantileOf(ascending, (i + 1) / PALETTE_SIZE),
		),
		histogram,
	};
};

export const layerFill = (
	key: MetricKey,
	value: number,
	stats: MetricStats,
) => {
	const bucket = stats.quantiles.filter(
		(threshold) => value > threshold,
	).length;
	return METRICS[key].palette[bucket];
};

export const similarityBucket = (
	county: County,
	filters: MetricFilter[],
	stats: Record<MetricKey, MetricStats>,
): number | "outside" | "none" => {
	if (filters.length === 0) return "none";
	let weightedDeviation = 0;
	let totalWeight = 0;
	for (const { key, weight, min, max, target } of filters) {
		const value = county.values[key];
		if (value < min || value > max) return "outside";
		const { scale } = METRICS[key];
		const deviation =
			Math.abs(toScale(scale, value) - toScale(scale, target)) /
			stats[key].spread;
		weightedDeviation += deviation * weight;
		totalWeight += weight;
	}
	const averageDeviation = weightedDeviation / totalWeight;
	return Math.min(PALETTE_SIZE - 1, Math.floor(averageDeviation * 2));
};

export const similarityFill = (
	county: County,
	filters: MetricFilter[],
	stats: Record<MetricKey, MetricStats>,
) => {
	const bucket = similarityBucket(county, filters, stats);
	if (bucket === "none") return NO_DATA_FILL;
	if (bucket === "outside") return OUTSIDE_RANGE_FILL;
	return SIMILARITY_PALETTE[bucket];
};
