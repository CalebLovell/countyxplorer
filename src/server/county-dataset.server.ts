import {
	type County,
	type CountyDataset,
	countyDatasetSchema,
} from "~/lib/county-data";
import { METRIC_KEYS, METRICS, type MetricKey } from "~/lib/metrics";
import { computeStats } from "~/lib/scoring";
import { rawCounties } from "~/server/raw-counties.server";
import type { RawCounty } from "~/server/raw-county";

const toCounty = (raw: RawCounty): County => {
	const estimated: MetricKey[] = [];
	if (raw.temperature.isEstimated) estimated.push("temperature");
	if (raw.housing.isEstimated) estimated.push("home_value");
	if (raw.rent.isEstimated) estimated.push("median_rent");
	if (raw.votes.isEstimated) estimated.push("politics");
	return {
		fips: raw.id,
		name: raw.name,
		state: raw.state,
		values: {
			population: raw.population,
			age: raw.medianAge,
			temperature: raw.temperature.avgTempF,
			home_value: raw.housing.medianHomeValue,
			median_rent: raw.rent.medianRent,
			politics: raw.votes.percentages.republican,
		},
		democratShare: raw.votes.percentages.democrat,
		estimated,
	};
};

const buildDataset = (): CountyDataset => {
	const counties = rawCounties.map(toCounty);
	const stats = Object.fromEntries(
		METRIC_KEYS.map((key) => [
			key,
			computeStats(
				counties.map((county) => county.values[key]),
				METRICS[key].scale,
			),
		]),
	) as CountyDataset["stats"];
	return countyDatasetSchema.parse({ counties, stats });
};

let dataset: CountyDataset | undefined;

export const loadCountyDataset = () => {
	dataset ??= buildDataset();
	return dataset;
};
