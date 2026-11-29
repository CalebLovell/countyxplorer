import type { CountyDataset } from "~/lib/county-data";
import { activeFilters, type Layer, type MapSearch } from "~/lib/map-search";
import { layerFill, similarityFill } from "~/lib/scoring";

export const mapFills = (
	dataset: CountyDataset,
	layer: Layer,
	search: MapSearch,
) => {
	const filters =
		layer === "combined" ? activeFilters(search, dataset.stats) : [];
	return new Map(
		dataset.counties.map((county) => [
			county.fips,
			layer === "combined"
				? similarityFill(county, filters, dataset.stats)
				: layerFill(layer, county.values[layer], dataset.stats[layer]),
		]),
	);
};
