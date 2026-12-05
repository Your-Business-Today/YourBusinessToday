<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { isTypingTarget } from '$lib/client/isTypingTarget';
	import { keyboardKeys } from '$lib/client/keyboardKeys';
	import { districtsAsked, pipelineHref } from '$lib/data/pipeline/pipelineStages';
	import type { FirmStepping } from '$lib/data/pipeline/pipelineStepping';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { stepping }: { stepping: FirmStepping } = $props();

	const districts = $derived(districtsAsked(page.url));
	const previousHref = $derived(hrefOf(stepping.previous));
	const nextHref = $derived(hrefOf(stepping.next));
	const stepClasses = 'rounded-full border border-hairline px-3 py-1.5 font-display text-sm text-chalk transition hover:border-chalk/40';
	const whereItSits = $derived(stepping.position === null ? `${stepping.total} left` : `${stepping.position} of ${stepping.total}`);
	const stepEnds = 'rounded-full border border-hairline px-3 py-1.5 font-display text-sm text-chalk/30';

	function hrefOf(row: PipelineRow | null): string | null {
		return row === null ? null : pipelineHref(row.stage, row.companyNumber, districts);
	}

	function stepOnArrow(event: KeyboardEvent) {
		const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
		if (hasModifier || isTypingTarget(event.target)) return;
		const stepsTo = { [keyboardKeys.arrowLeft]: previousHref, [keyboardKeys.arrowRight]: nextHref }[event.key] ?? null;
		if (stepsTo === null) return;
		event.preventDefault();
		goto(stepsTo, { noScroll: true, keepFocus: true });
	}
</script>

<svelte:window onkeydown={stepOnArrow} />

<nav aria-label="Step through the firms" class="flex shrink-0 items-center gap-3">
	{#if previousHref === null}
		<span class={stepEnds} aria-hidden="true">←</span>
	{:else}
		<a href={previousHref} data-sveltekit-noscroll data-sveltekit-keepfocus class={stepClasses} aria-label="Previous firm">←</a>
	{/if}
	<span class="text-xs text-chalk-subtle">{whereItSits} · use the ← → keys</span>
	{#if nextHref === null}
		<span class={stepEnds} aria-hidden="true">→</span>
	{:else}
		<a href={nextHref} data-sveltekit-noscroll data-sveltekit-keepfocus class={stepClasses} aria-label="Next firm">→</a>
	{/if}
</nav>
