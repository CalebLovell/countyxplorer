import {
	createFileRoute,
	redirect,
	stripSearchParams,
} from "@tanstack/react-router";
import { AppHeader } from "~/components/app-header";
import { CountyDetailCard } from "~/components/county-detail-card";
import { FiltersPanel } from "~/components/filters-panel";
import { LayerNav, layerLabel } from "~/components/layer-nav";
import { MapCard } from "~/components/map-card";
import { SiteFooter } from "~/components/site-footer";
import { TypicalCountyCard } from "~/components/typical-county-card";
import { APP_NAME } from "~/lib/app-name";
import { countyDatasetQuery } from "~/lib/county-query";
import {
	layerParamsSchema,
	mapSearchSchema,
	STRIPPABLE_DEFAULTS,
} from "~/lib/map-search";
import { prefetchInBrowser } from "~/lib/query-client";

export const Route = createFileRoute("/$layer")({
	params: {
		parse: (params) => layerParamsSchema.parse(params),
		stringify: ({ layer }) => ({ layer }),
	},
	validateSearch: mapSearchSchema,
	search: { middlewares: [stripSearchParams(STRIPPABLE_DEFAULTS)] },
	beforeLoad: ({ params, location }) => {
		if (location.pathname !== `/${params.layer}`) {
			throw redirect({
				to: "/$layer",
				params: { layer: params.layer },
				search: location.search,
			});
		}
	},
	loader: ({ context }) => {
		prefetchInBrowser(context.queryClient, countyDatasetQuery);
	},
	head: ({ params }) => ({
		meta: [{ title: `${layerLabel(params.layer)} · ${APP_NAME}` }],
	}),
	component: MapPage,
});

function MapPage() {
	return (
		<div className="flex min-h-dvh flex-col gap-page xl:h-dvh">
			<AppHeader />
			<LayerNav />
			<main className="grid flex-1 items-start gap-page px-page pb-page md:grid-cols-2 xl:min-h-0 xl:grid-cols-[18rem_minmax(0,1fr)_20rem] xl:grid-rows-[minmax(0,1fr)_auto] xl:items-stretch">
				<div className="md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-span-2 xl:row-start-1">
					<MapCard />
				</div>
				<aside
					aria-label="County"
					className="flex flex-col gap-page xl:col-start-1 xl:row-start-1 xl:overflow-y-auto"
				>
					<CountyDetailCard />
					<TypicalCountyCard />
				</aside>
				<aside
					aria-label="Filters"
					className="flex flex-col gap-page xl:col-start-3 xl:row-span-2 xl:row-start-1 xl:overflow-y-auto"
				>
					<FiltersPanel />
				</aside>
				<div className="md:col-span-2 xl:col-span-1 xl:col-start-1 xl:row-start-2">
					<SiteFooter />
				</div>
			</main>
		</div>
	);
}
