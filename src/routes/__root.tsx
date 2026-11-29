import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { Home } from "lucide-react";
import type { ReactNode } from "react";
import { Toaster } from "~/components/ui/toaster";
import { APP_NAME } from "~/lib/app-name";
import appCss from "~/styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
	{
		head: () => ({
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ title: APP_NAME },
				{
					name: "description",
					content:
						"Compare every U.S. county by population, age, climate, housing costs and politics.",
				},
			],
			links: [
				{ rel: "stylesheet", href: appCss },
				{ rel: "icon", href: "/favicon.ico" },
				{ rel: "manifest", href: "/manifest.json" },
			],
		}),
		shellComponent: RootDocument,
		notFoundComponent: () => <StatusPage message="That page doesn't exist." />,
		errorComponent: () => <StatusPage message="Something went wrong." />,
	},
);

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body className="min-w-80 bg-radial-[at_bottom_right] from-red-100 via-orange-100 to-blue-100 bg-fixed font-sans text-ink antialiased">
				{children}
				<Toaster />
				<Scripts />
			</body>
		</html>
	);
}

function StatusPage({ message }: { message: string }) {
	return (
		<main className="flex min-h-dvh flex-col items-center justify-center gap-page p-page text-center">
			<p className="font-semibold text-ink">{message}</p>
			<Link
				to="/"
				className="flex h-control items-center gap-1.5 rounded-md bg-accent px-3 font-medium text-white text-xs hover:bg-indigo-700"
			>
				<Home aria-hidden className="size-4" />
				Back to the map
			</Link>
		</main>
	);
}
