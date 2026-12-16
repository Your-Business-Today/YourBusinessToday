<script lang="ts">
	import type { DocumentPager } from '$lib/legacyArchives/jbb/documents/documentPager';

	let { pager, registerHref }: { pager: DocumentPager; registerHref: string } = $props();

	const linkClasses = 'rounded border border-line px-3 py-1.5 text-sm text-ink-subtle hover:text-ink';
</script>

<nav class="flex flex-wrap items-center justify-between gap-3" aria-label="Documents">
	<a href={registerHref} class="text-sm text-ink-subtle hover:text-ink">← Back to register</a>
	<div class="flex items-center gap-2">
		{#if pager.previousHref !== null}<a href={pager.previousHref} class={linkClasses}>← Previous</a>{/if}
		{#if pager.positionText !== null}<span class="text-xs text-ink-subtle tabular-nums">{pager.positionText}</span>{/if}
		{#if pager.nextHref !== null}<a href={pager.nextHref} class={linkClasses}>Next →</a>{/if}
	</div>
</nav>
