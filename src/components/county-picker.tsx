import {
	Combobox,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
} from "@headlessui/react";
import { Search } from "lucide-react";
import { useState } from "react";
import type { County } from "~/lib/county-data";
import { matchCounties } from "~/lib/county-search";

type CountyPickerProps = {
	counties: County[] | undefined;
	onPick: (fips: string) => void;
};

export function CountyPicker({ counties, onPick }: CountyPickerProps) {
	const [query, setQuery] = useState("");
	const matches = counties ? matchCounties(counties, query) : [];

	return (
		<Combobox
			value={null}
			onChange={(county: County | null) => {
				if (!county) return;
				onPick(county.fips);
				setQuery("");
			}}
			onClose={() => setQuery("")}
			disabled={!counties}
		>
			<div className="relative">
				<Search
					aria-hidden
					className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted"
				/>
				<ComboboxInput
					aria-label="Find a county"
					placeholder="Find a county"
					displayValue={() => query}
					onChange={(event) => setQuery(event.target.value)}
					className="h-control w-full rounded-md border border-line bg-white pr-3 pl-8 text-ink text-sm placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50"
				/>
			</div>
			<ComboboxOptions
				anchor="bottom start"
				className="z-50 max-h-72 w-(--input-width) overflow-y-auto rounded-md border border-line bg-white py-1 text-sm shadow-lg empty:invisible"
			>
				{matches.map((county) => (
					<ComboboxOption
						key={county.fips}
						value={county}
						className="flex min-h-control cursor-pointer items-center px-3 text-ink data-focus:bg-accent-soft"
					>
						<span className="truncate">
							{county.name}
							<span className="text-muted">, {county.state}</span>
						</span>
					</ComboboxOption>
				))}
			</ComboboxOptions>
		</Combobox>
	);
}
