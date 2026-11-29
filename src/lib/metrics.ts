export const METRIC_KEYS = [
	"population",
	"age",
	"temperature",
	"home_value",
	"median_rent",
	"politics",
] as const;

export type MetricKey = (typeof METRIC_KEYS)[number];

export type MetricScale = "linear" | "log";

export type Metric = {
	key: MetricKey;
	label: string;
	navLabel: string;
	lowLabel: string;
	highLabel: string;
	scale: MetricScale;
	format: (value: number) => string;
	round: (value: number) => number;
	palette: readonly string[];
	source: string;
};

const compactNumber = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumSignificantDigits: 3,
});

const compactDollars = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	notation: "compact",
	maximumSignificantDigits: 3,
});

const dollars = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

const toSignificant = (value: number, digits: number) =>
	value === 0 ? 0 : Number(value.toPrecision(digits));

const toDecimals = (value: number, decimals: number) =>
	Math.round(value * 10 ** decimals) / 10 ** decimals;

export const METRICS: Record<MetricKey, Metric> = {
	population: {
		key: "population",
		label: "Population",
		navLabel: "Population",
		lowLabel: "Fewer people",
		highLabel: "More people",
		scale: "log",
		format: (value) => compactNumber.format(value),
		round: (value) => toSignificant(value, 3),
		palette: [
			"#ffffcc",
			"#ffeda0",
			"#fed976",
			"#feb24c",
			"#fd8d3c",
			"#fc4e2a",
			"#e31a1c",
			"#bd0026",
			"#800026",
		],
		source:
			"U.S. Census Bureau ACS 5-Year Estimates. Total resident population per county.",
	},
	age: {
		key: "age",
		label: "Median age",
		navLabel: "Age",
		lowLabel: "Younger",
		highLabel: "Older",
		scale: "linear",
		format: (value) => `${toDecimals(value, 1)} yrs`,
		round: (value) => toDecimals(value, 1),
		palette: [
			"#f7fcfd",
			"#e0ecf4",
			"#bfd3e6",
			"#9ebcda",
			"#8c96c6",
			"#8c6bb1",
			"#88419d",
			"#810f7c",
			"#4d004b",
		],
		source:
			"U.S. Census Bureau ACS 5-Year Estimates. Median age of all county residents.",
	},
	temperature: {
		key: "temperature",
		label: "Avg. temperature",
		navLabel: "Temperature",
		lowLabel: "Colder",
		highLabel: "Warmer",
		scale: "linear",
		format: (value) => `${Math.round(value)}°F`,
		round: (value) => toDecimals(value, 1),
		palette: [
			"#2166ac",
			"#4393c3",
			"#74add1",
			"#abd9e9",
			"#ffffbf",
			"#fee090",
			"#fdae61",
			"#f46d43",
			"#d73027",
		],
		source:
			"NOAA NCEI climate normals. Average annual temperature. Some rural counties use interpolated estimates.",
	},
	home_value: {
		key: "home_value",
		label: "Median home value",
		navLabel: "Home value",
		lowLabel: "Cheaper",
		highLabel: "Pricier",
		scale: "log",
		format: (value) => compactDollars.format(value),
		round: (value) => toSignificant(value, 3),
		palette: [
			"#f7fcf5",
			"#e5f5e0",
			"#c7e9c0",
			"#a1d99b",
			"#74c476",
			"#41ab5d",
			"#238b45",
			"#006d2c",
			"#00441b",
		],
		source:
			"U.S. Census Bureau ACS 5-Year Estimates. Median value of owner-occupied homes. Some counties use estimates.",
	},
	median_rent: {
		key: "median_rent",
		label: "Median rent",
		navLabel: "Rent",
		lowLabel: "Cheaper",
		highLabel: "Pricier",
		scale: "linear",
		format: (value) => dollars.format(value),
		round: (value) => Math.round(value),
		palette: [
			"#fff5eb",
			"#fee6ce",
			"#fdd0a2",
			"#fdae6b",
			"#fd8d3c",
			"#f16913",
			"#d94801",
			"#a63603",
			"#7f2704",
		],
		source:
			"U.S. Census Bureau ACS and HUD Fair Market Rents. Median gross rent. Some counties use estimates.",
	},
	politics: {
		key: "politics",
		label: "Political lean",
		navLabel: "Politics",
		lowLabel: "Democratic",
		highLabel: "Republican",
		scale: "linear",
		format: (value) => `${toDecimals(value, 1)}% R`,
		round: (value) => toDecimals(value, 1),
		palette: [
			"#053061",
			"#2166ac",
			"#4393c3",
			"#92c5de",
			"#f7f7f7",
			"#f4a582",
			"#d6604d",
			"#b2182b",
			"#67001f",
		],
		source:
			"MIT Election Data and Science Lab. Republican share of the vote in the most recent presidential election.",
	},
};

export const toScale = (scale: MetricScale, value: number) =>
	scale === "log" ? Math.log10(Math.max(value, 1)) : value;

export const fromScale = (scale: MetricScale, position: number) =>
	scale === "log" ? 10 ** position : position;
