import { HISTOGRAM_BINS } from "~/lib/scoring";

type HistogramProps = {
	bins: number[] | undefined;
	from: number;
	to: number;
	active: boolean;
};

const PLACEHOLDER_BINS = Array.from(
	{ length: HISTOGRAM_BINS },
	(_, i) => 30 + 50 * Math.sin((i / HISTOGRAM_BINS) * Math.PI),
);

export function Histogram({ bins, from, to, active }: HistogramProps) {
	const heights = bins ?? PLACEHOLDER_BINS;
	const tallest = Math.max(...heights, 1);
	return (
		<div aria-hidden className="flex h-10 items-end gap-px">
			{heights.map((count, i) => {
				const center = (i + 0.5) / HISTOGRAM_BINS;
				const inRange = bins && active && center >= from && center <= to;
				return (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: bins are fixed positions
						key={i}
						className={`flex-1 rounded-t-sm transition-colors ${bins ? "" : "animate-pulse"} ${inRange ? "bg-indigo-400" : "bg-skeleton"}`}
						style={{ height: `${Math.max(4, (count / tallest) * 100)}%` }}
					/>
				);
			})}
		</div>
	);
}
