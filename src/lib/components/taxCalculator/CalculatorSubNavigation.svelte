<script lang="ts">
	let { comparisonCount }: { comparisonCount: number } = $props();

	const linkClasses = `flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-1 text-sm transition hover:text-ink`;
	const quietLinkClasses = `${linkClasses} border-transparent text-ink-muted`;
</script>

<nav
	aria-label="Calculator sections"
	class="sticky top-0 z-30 border-b border-line bg-page supports-[backdrop-filter]:bg-page"
>
	<div class="scrollbar-hidden mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-4 sm:px-6">
		<a href="#calculator" class={`${linkClasses} border-action text-ink`} aria-current="page"><span class="sm:hidden">Calculator</span><span class="hidden sm:inline">Take-home calculator</span></a>
		<a href="#my-comparisons" class={quietLinkClasses}>
			<span class="hidden sm:inline">My</span> comparisons
			<span class="grid min-w-6 place-items-center rounded bg-line px-1.5 font-mono text-xs text-ink">
				{comparisonCount}
			</span>
		</a>
		<a href="#how-it-works" class={`${quietLinkClasses} sm:ml-auto`}>
			How it works
			<span class="grid size-5 place-items-center rounded-full border border-line text-xs" aria-hidden="true">?</span>
		</a>
	</div>
</nav>
