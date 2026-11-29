import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { countyDatasetSchema } from "~/lib/county-data";
import { loadCountyDataset } from "~/server/county-dataset.server";

export const getCountyDataset = createServerFn({ method: "GET" }).handler(
	() => {
		setResponseHeader(
			"cache-control",
			"public, max-age=3600, stale-while-revalidate=86400",
		);
		return countyDatasetSchema.parse(loadCountyDataset());
	},
);

export const countyDatasetQuery = queryOptions({
	queryKey: ["county-dataset"],
	queryFn: () => getCountyDataset(),
	staleTime: Number.POSITIVE_INFINITY,
});
