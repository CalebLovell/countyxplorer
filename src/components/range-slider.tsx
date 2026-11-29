import { SLIDER_STEPS } from "~/lib/slider-scale";

type RangeSliderProps = {
	label: string;
	min: number;
	max: number;
	target: number;
	disabled: boolean;
	onChange: (positions: { min: number; max: number; target: number }) => void;
};

const THUMB =
	"pointer-events-none absolute inset-x-0 h-full w-full appearance-none bg-transparent focus-visible:outline-none disabled:opacity-50 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none";

const BOUND_THUMB = `${THUMB} [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500 focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-indigo-300`;

const TARGET_THUMB = `${THUMB} [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-2.5 [&::-moz-range-thumb]:rounded-sm [&::-moz-range-thumb]:bg-indigo-900 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:bg-indigo-900 focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-indigo-300`;

export function RangeSlider({
	label,
	min,
	max,
	target,
	disabled,
	onChange,
}: RangeSliderProps) {
	const percent = (position: number) => (position / SLIDER_STEPS) * 100;
	const clamp = (value: number, low: number, high: number) =>
		Math.min(high, Math.max(low, value));

	return (
		<div className="relative flex h-control items-center">
			<span className="absolute inset-x-0 h-2 rounded-full bg-skeleton" />
			<span
				className="absolute h-2 rounded-full bg-indigo-200"
				style={{ left: `${percent(min)}%`, right: `${100 - percent(max)}%` }}
			/>
			<input
				type="range"
				aria-label={`${label} minimum`}
				min={0}
				max={SLIDER_STEPS}
				value={min}
				disabled={disabled}
				className={`${BOUND_THUMB} z-20`}
				onChange={(event) => {
					const next = Math.min(Number(event.target.value), max);
					onChange({ min: next, max, target: clamp(target, next, max) });
				}}
			/>
			<input
				type="range"
				aria-label={`${label} maximum`}
				min={0}
				max={SLIDER_STEPS}
				value={max}
				disabled={disabled}
				className={`${BOUND_THUMB} z-10`}
				onChange={(event) => {
					const next = Math.max(Number(event.target.value), min);
					onChange({ min, max: next, target: clamp(target, min, next) });
				}}
			/>
			<input
				type="range"
				aria-label={`${label} target`}
				min={0}
				max={SLIDER_STEPS}
				value={target}
				disabled={disabled}
				className={`${TARGET_THUMB} z-30`}
				onChange={(event) =>
					onChange({
						min,
						max,
						target: clamp(Number(event.target.value), min, max),
					})
				}
			/>
		</div>
	);
}
