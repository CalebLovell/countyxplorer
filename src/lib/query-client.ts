import {
	type FetchQueryOptions,
	QueryClient,
	type QueryKey,
} from "@tanstack/react-query";

export const createQueryClient = () =>
	new QueryClient({
		defaultOptions: {
			queries: { retry: 1, refetchOnWindowFocus: false },
		},
	});

export const prefetchInBrowser = <T, Key extends QueryKey>(
	queryClient: QueryClient,
	options: FetchQueryOptions<T, Error, T, Key>,
) => {
	if (typeof window !== "undefined") void queryClient.prefetchQuery(options);
};
