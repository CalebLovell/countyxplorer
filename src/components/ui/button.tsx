import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
	primary: "bg-accent text-white hover:bg-indigo-700",
	secondary: "border border-line bg-white text-ink hover:bg-slate-50",
	ghost: "text-ink hover:bg-slate-200/60",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	icon: LucideIcon;
	variant?: ButtonVariant;
	iconOnly?: boolean;
};

export function Button({
	icon: Icon,
	variant = "secondary",
	iconOnly = false,
	className = "",
	children,
	type = "button",
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={`inline-flex h-control shrink-0 items-center justify-center gap-1.5 rounded-md font-medium text-xs transition-colors focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 disabled:opacity-50 ${iconOnly ? "w-control" : "px-3"} ${VARIANT_CLASSES[variant]} ${className}`}
			{...props}
		>
			<Icon aria-hidden className="size-4 shrink-0" />
			{iconOnly ? <span className="sr-only">{children}</span> : children}
		</button>
	);
}
