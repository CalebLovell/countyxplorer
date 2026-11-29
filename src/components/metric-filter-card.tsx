import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { Histogram } from "~/components/histogram";
import { RangeSlider } from "~/components/range-slider";
import { Card } from "~/components/ui/card";
import { InfoPopover } from "~/components/ui/info-popover";
import { Skeleton } from "~/components/ui/skeleton";
import { Switch } from "~/components/ui/switch";
import type { MetricStats } from "~/lib/county-data";
import { METRICS, type MetricKey } from "~/lib/metrics";
import type { MetricFilter } from "~/lib/scoring";
import {
	type MetricRange,
	SLIDER_STEPS,
	sameRange,
	sliderScale,
} from "~/lib/slider-scale";

type MetricFilterCardProps = {
	metricKey: MetricKey;
	enabled: boolean;
	weight: number;
	stats: MetricStats | undefined;
	filter: MetricFilter | undefined;
	onToggle: (enabled: boolean) => void;
	onWeightChange: (weight: number) => void;
	onRangeChange: (range: MetricRange) => void;
};

const COMMIT_DELAY_MS = 200;

export function MetricFilterCard({
	metricKey,
	enabled,
	weight,
	stats,
	filter,
	onToggle,
	onWeightChange,
	onRangeChange,
}: MetricFilterCardProps) {
	const metric = METRICS[metricKey];
	const committed: MetricRange | undefined = filter && {
		min: filter.min,
		max: filter.max,
		target: filter.target,
	};
	const [draft, setDraft] = useState(committed);
	const [lastCommitted, setLastCommitted] = useState(committed);
	if (!sameRange(committed, lastCommitted)) {
		setLastCommitted(committed);
		setDraft(committed);
	}
	const commitRange = useDebouncedCallback(onRangeChange, COMMIT_DELAY_MS);

	const scale = stats && sliderScale(metric.scale, stats);
	const positions =
		scale && draft
			? {
					min: scale.toPosition(draft.min),
					max: scale.toPosition(draft.max),
					target: scale.toPosition(draft.target),
				}
			: { min: 0, max: SLIDER_STEPS, target: SLIDER_STEPS / 2 };

	const handleSliderChange = (next: typeof positions) => {
		if (!scale) return;
		const range = {
			min: scale.toValue(next.min),
			max: scale.toValue(next.max),
			target: scale.toValue(next.target),
		};
		setDraft(range);
		commitRange(range);
	};

	return (
		<Card
			className={enabled ? "" : "opacity-75"}
			title={
				<span className="flex items-center gap-1">
					{metric.label}
					<InfoPopover label={metric.label} text={metric.source} />
				</span>
			}
			action={
				<Switch
					checked={enabled}
					onChange={onToggle}
					label={`Use ${metric.label.toLowerCase()}`}
				/>
			}
		>
			<div>
				<Histogram
					bins={stats?.histogram}
					from={positions.min / SLIDER_STEPS}
					to={positions.max / SLIDER_STEPS}
					active={enabled}
				/>
				<RangeSlider
					label={metric.label}
					min={positions.min}
					max={positions.max}
					target={positions.target}
					disabled={!enabled || !scale}
					onChange={handleSliderChange}
				/>
				<dl className="grid grid-cols-3 text-xs tabular-nums">
					<RangeValue label="Min" value={draft?.min} format={metric.format} />
					<RangeValue
						label="Target"
						value={draft?.target}
						format={metric.format}
						className="text-center font-semibold"
					/>
					<RangeValue
						label="Max"
						value={draft?.max}
						format={metric.format}
						className="text-right"
					/>
				</dl>
			</div>
			<label className="flex items-center gap-page text-muted text-xs">
				<span className="w-12 shrink-0">Weight</span>
				<input
					type="range"
					min={1}
					max={5}
					step={1}
					value={weight}
					disabled={!enabled}
					onChange={(event) => onWeightChange(Number(event.target.value))}
					className="h-control min-w-0 flex-1 cursor-pointer accent-accent disabled:cursor-not-allowed disabled:opacity-50"
				/>
				<span className="w-6 text-right font-semibold text-ink tabular-nums">
					{weight}/5
				</span>
			</label>
		</Card>
	);
}

function RangeValue({
	label,
	value,
	format,
	className = "",
}: {
	label: string;
	value: number | undefined;
	format: (value: number) => string;
	className?: string;
}) {
	return (
		<div className={`min-w-0 ${className}`}>
			<dt className="text-[10px] text-muted uppercase tracking-wide">
				{label}
			</dt>
			<dd className="h-4 truncate text-ink">
				{value === undefined ? (
					<Skeleton className="h-3 w-10" />
				) : (
					<span className="animate-fade-in">{format(value)}</span>
				)}
			</dd>
		</div>
	);
}
