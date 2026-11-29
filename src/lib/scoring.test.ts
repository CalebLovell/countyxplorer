import assert from "node:assert/strict";
import { test } from "node:test";
import type { County, MetricStats } from "~/lib/county-data";
import { METRIC_KEYS, type MetricKey } from "~/lib/metrics";
import {
	computeStats,
	NO_DATA_FILL,
	OUTSIDE_RANGE_FILL,
	SIMILARITY_PALETTE,
	similarityFill,
} from "~/lib/scoring";

const county = (population: number): County => ({
	fips: "01001",
	name: "Test County",
	state: "Test",
	values: {
		population,
		age: 40,
		temperature: 55,
		home_value: 200000,
		median_rent: 900,
		politics: 50,
	},
	democratShare: 48,
	estimated: [],
});

const stats = Object.fromEntries(
	METRIC_KEYS.map((key) => [key, computeStats([1000, 10000, 100000], "log")]),
) as Record<MetricKey, MetricStats>;

const populationFilter = {
	key: "population" as const,
	weight: 3,
	min: 5000,
	max: 50000,
	target: 10000,
};

test("a county on target is the darkest colour", () => {
	assert.equal(
		similarityFill(county(10000), [populationFilter], stats),
		SIMILARITY_PALETTE[0],
	);
});

test("a county outside a range is marked outside", () => {
	assert.equal(
		similarityFill(county(60000), [populationFilter], stats),
		OUTSIDE_RANGE_FILL,
	);
});

test("no active filters leaves every county neutral", () => {
	assert.equal(similarityFill(county(10000), [], stats), NO_DATA_FILL);
});

test("log metrics spread evenly across orders of magnitude", () => {
	const { histogram } = computeStats([10, 100, 1000], "log");
	assert.equal(histogram[0], 1);
	assert.equal(histogram[histogram.length - 1], 1);
	assert.equal(
		histogram.reduce((sum, count) => sum + count, 0),
		3,
	);
});
