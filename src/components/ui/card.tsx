import type { ReactNode } from "react";

type CardProps = {
	title?: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	className?: string;
	children?: ReactNode;
};

export function Card({
	title,
	description,
	action,
	className = "",
	children,
}: CardProps) {
	return (
		<section
			className={`flex min-w-0 flex-col gap-page rounded-lg border border-line bg-surface p-page shadow-sm backdrop-blur-sm ${className}`}
		>
			{(title || action) && (
				<header className="flex min-h-control items-center justify-between gap-page">
					<div className="min-w-0">
						{title && (
							<h2 className="truncate font-semibold text-ink text-sm">
								{title}
							</h2>
						)}
						{description && <p className="text-muted text-xs">{description}</p>}
					</div>
					{action}
				</header>
			)}
			{children}
		</section>
	);
}
