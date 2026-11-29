import type { Layer } from "~/lib/map-search";
import { METRICS } from "~/lib/metrics";
import { OUTSIDE_RANGE_FILL, SIMILARITY_PALETTE } from "~/lib/scoring";

type MapLegendProps = {
	layer: Layer;
	hasActiveFilters: boolean;
};

export function MapLegend({ layer, hasActiveFilters }: MapLegendProps) {
	const isCombined = layer === "combined";
	const palette = isCombined
		? [...SIMILARITY_PALETTE].reverse()
		: METRICS[layer].palette;
	const lowLabel = isCombined ? "Least similar" : METRICS[layer].lowLabel;
	const highLabel = isCombined ? "Most similar" : METRICS[layer].highLabel;

	return (
		<div className="flex min-h-control flex-wrap items-center justify-center gap-x-page gap-y-1 text-ink text-xs">
			{isCombined && !hasActiveFilters ? (
				<p className="text-muted">Turn on a filter to compare counties.</p>
			) : (
				<>
					<div className="flex items-center gap-2">
						<span className="font-medium">{lowLabel}</span>
						<div className="flex overflow-hidden rounded border border-line">
							{palette.map((color) => (
								<span
									key={color}
									className="h-4 w-4 sm:w-6"
									style={{ backgroundColor: color }}
								/>
							))}
						</div>
						<span className="font-medium">{highLabel}</span>
					</div>
					{isCombined && (
						<div className="flex items-center gap-1.5">
							<span
								className="h-4 w-4 rounded border border-line"
								style={{ backgroundColor: OUTSIDE_RANGE_FILL }}
							/>
							<span className="text-muted">Outside range</span>
						</div>
					)}
				</>
			)}
		</div>
	);
}
