export function AppHeader() {
	return (
		<header className="flex min-h-control items-center px-page pt-page">
			<div className="min-w-0">
				<h1 className="font-bold text-base text-ink sm:text-xl">
					CountyXplorer
				</h1>
				<p className="truncate text-muted text-xs">
					Find U.S. counties that fit what you want.
				</p>
			</div>
		</header>
	);
}
