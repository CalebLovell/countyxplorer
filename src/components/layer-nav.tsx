import { Link } from "@tanstack/react-router";
import {
	Cake,
	Home,
	KeyRound,
	Layers,
	type LucideIcon,
	Thermometer,
	Users,
	Vote,
} from "lucide-react";
import { LAYERS, type Layer } from "~/lib/map-search";
import { METRICS } from "~/lib/metrics";

const LAYER_ICONS: Record<Layer, LucideIcon> = {
	combined: Layers,
	population: Users,
	age: Cake,
	temperature: Thermometer,
	home_value: Home,
	median_rent: KeyRound,
	politics: Vote,
};

export const layerLabel = (layer: Layer) =>
	layer === "combined" ? "Combined" : METRICS[layer].navLabel;

export function LayerNav() {
	return (
		<nav aria-label="Map layer" className="overflow-x-auto px-page">
			<ul className="mx-auto flex w-max gap-1 rounded-full border border-line bg-surface p-1 shadow-sm">
				{LAYERS.map((layer) => {
					const Icon = LAYER_ICONS[layer];
					return (
						<li key={layer}>
							<Link
								to="/$layer"
								params={{ layer }}
								search={(prev) => prev}
								activeOptions={{ includeSearch: false }}
								className="flex h-control items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-medium text-muted text-xs transition-colors hover:text-ink data-[status=active]:bg-accent data-[status=active]:text-white"
							>
								<Icon aria-hidden className="size-4" />
								{layerLabel(layer)}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
