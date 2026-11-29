import { type MouseEvent, memo } from "react";
import {
	COUNTY_SHAPES,
	MAP_HEIGHT,
	MAP_WIDTH,
	NATION_BORDER,
	STATE_BORDERS,
} from "~/lib/county-shapes";
import { NO_DATA_FILL } from "~/lib/scoring";

type CountyMapProps = {
	fills: Map<string, string> | undefined;
	names: Map<string, string> | undefined;
	selectedFips: string | undefined;
	onSelect: (fips: string) => void;
};

const BORDER_COLOR = "#090821";

export const CountyMap = memo(function CountyMap({
	fills,
	names,
	selectedFips,
	onSelect,
}: CountyMapProps) {
	const selected = COUNTY_SHAPES.find((shape) => shape.fips === selectedFips);

	const handleClick = (event: MouseEvent<SVGGElement>) => {
		const fips = (event.target as Element).getAttribute("data-fips");
		if (fips && fills?.has(fips)) onSelect(fips);
	};

	return (
		<svg
			viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
			className="size-full"
			role="img"
			aria-label="Map of United States counties"
		>
			<defs>
				<filter id="selected-glow" x="-50%" y="-50%" width="200%" height="200%">
					<feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="black" />
				</filter>
			</defs>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: one delegated handler for ~3,100 paths; keyboard users pick counties in the detail card */}
			<g onClick={handleClick} className={fills ? "cursor-pointer" : undefined}>
				{COUNTY_SHAPES.map(({ fips, d }) => (
					<path
						key={fips}
						d={d}
						data-fips={fips}
						fill={fills?.get(fips) ?? NO_DATA_FILL}
						stroke={BORDER_COLOR}
						strokeWidth={0.3}
						className="transition-[fill] duration-200"
					>
						{names?.has(fips) && <title>{names.get(fips)}</title>}
					</path>
				))}
			</g>
			<path
				d={STATE_BORDERS}
				fill="none"
				stroke={BORDER_COLOR}
				strokeWidth={0.7}
			/>
			<path
				d={NATION_BORDER}
				fill="none"
				stroke={BORDER_COLOR}
				strokeWidth={0.7}
			/>
			{selected && (
				<path
					d={selected.d}
					fill={fills?.get(selected.fips) ?? NO_DATA_FILL}
					stroke="black"
					strokeWidth={1.5}
					filter="url(#selected-glow)"
					pointerEvents="none"
				/>
			)}
		</svg>
	);
});
