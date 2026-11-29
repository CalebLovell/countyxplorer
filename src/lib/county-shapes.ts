import { geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection } from "topojson-specification";
import { usaCountyGeojson } from "~/lib/usa-topology";

export const MAP_WIDTH = 960;
export const MAP_HEIGHT = 600;

const path = geoPath();
const { counties, states, nation } = usaCountyGeojson.objects as Record<
	"counties" | "states" | "nation",
	GeometryCollection
>;

export const COUNTY_SHAPES = feature(usaCountyGeojson, counties).features.map(
	(county) => ({
		fips: String(county.id).padStart(5, "0"),
		d: path(county) ?? "",
	}),
);

export const STATE_BORDERS =
	path(mesh(usaCountyGeojson, states, (a, b) => a !== b)) ?? "";

export const NATION_BORDER = path(mesh(usaCountyGeojson, nation)) ?? "";
