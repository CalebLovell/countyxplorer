import type { MetricStats } from "~/lib/county-data";
import { fromScale, type MetricScale, toScale } from "~/lib/metrics";

export const SLIDER_STEPS = 1000;

export const sliderScale = (scale: MetricScale, stats: MetricStats) => {
	const scaledMin = toScale(scale, stats.min);
	const span = toScale(scale, stats.max) - scaledMin || 1;
	return {
		toPosition: (value: number) =>
			Math.round(((toScale(scale, value) - scaledMin) / span) * SLIDER_STEPS),
		toValue: (position: number) =>
			Math.min(
				stats.max,
				Math.max(
					stats.min,
					fromScale(scale, scaledMin + (position / SLIDER_STEPS) * span),
				),
			),
	};
};

export type MetricRange = { min: number; max: number; target: number };

export const sameRange = (a?: MetricRange, b?: MetricRange) =>
	a?.min === b?.min && a?.max === b?.max && a?.target === b?.target;
