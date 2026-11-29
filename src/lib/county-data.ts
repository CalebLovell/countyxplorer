import { z } from "zod";
import { METRIC_KEYS, type MetricKey } from "~/lib/metrics";

const metricRecord = <T extends z.ZodType>(schema: T) =>
	z.object(
		Object.fromEntries(METRIC_KEYS.map((key) => [key, schema])) as Record<
			MetricKey,
			T
		>,
	);

export const countySchema = z.object({
	fips: z.string().regex(/^\d{5}$/),
	name: z.string(),
	state: z.string(),
	values: metricRecord(z.number()),
	democratShare: z.number(),
	estimated: z.array(z.enum(METRIC_KEYS)),
});

export const metricStatsSchema = z.object({
	min: z.number(),
	max: z.number(),
	median: z.number(),
	spread: z.number().positive(),
	quantiles: z.array(z.number()),
	histogram: z.array(z.number().int().nonnegative()),
});

export const countyDatasetSchema = z.object({
	counties: z.array(countySchema),
	stats: metricRecord(metricStatsSchema),
});

export type County = z.infer<typeof countySchema>;
export type MetricStats = z.infer<typeof metricStatsSchema>;
export type CountyDataset = z.infer<typeof countyDatasetSchema>;
