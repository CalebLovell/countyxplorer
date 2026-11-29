import { CheckCircle2, CircleAlert } from "lucide-react";
import { Toaster as Sonner, toast } from "sonner";

export { toast };

export function Toaster() {
	return (
		<Sonner
			position="top-right"
			offset={12}
			mobileOffset={12}
			icons={{
				success: <CheckCircle2 className="size-4 text-emerald-700" />,
				error: <CircleAlert className="size-4 text-red-700" />,
			}}
			toastOptions={{
				unstyled: true,
				classNames: {
					toast:
						"flex w-full items-center gap-2 rounded-lg border border-line bg-white p-page text-ink text-sm shadow-lg data-[type=error]:border-red-200 data-[type=success]:border-emerald-200 data-[type=error]:bg-red-50 data-[type=success]:bg-emerald-50",
					title:
						"font-medium in-data-[type=error]:text-red-800 in-data-[type=success]:text-emerald-800",
				},
			}}
		/>
	);
}
