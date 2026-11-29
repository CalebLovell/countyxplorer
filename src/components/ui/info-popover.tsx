import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Info } from "lucide-react";

export function InfoPopover({ label, text }: { label: string; text: string }) {
	return (
		<Popover className="relative flex">
			<PopoverButton className="flex size-control items-center justify-center rounded-md text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
				<Info aria-hidden className="size-4" />
				<span className="sr-only">About {label}</span>
			</PopoverButton>
			<PopoverPanel
				anchor="bottom start"
				className="z-50 w-64 max-w-[calc(100vw-2*var(--spacing-page))] rounded-lg border border-line bg-white p-page text-muted text-xs shadow-lg"
			>
				{text}
			</PopoverPanel>
		</Popover>
	);
}
