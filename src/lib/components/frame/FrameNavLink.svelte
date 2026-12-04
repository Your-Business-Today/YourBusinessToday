<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import FrameStepCount from './FrameStepCount.svelte';
	import FrameStepNumber from './FrameStepNumber.svelte';
	import type { FrameSectionLink } from './frameGroups';

	let { link, isCurrent }: { link: FrameSectionLink; isCurrent: boolean } = $props();

	const toneClasses = $derived(
		isCurrent ? 'border-action bg-page font-semibold text-ink' : 'border-transparent font-medium text-ink-subtle'
	);
	const step = $derived(link.step);
</script>

<a
	href={link.href}
	aria-current={isCurrent ? 'page' : undefined}
	class={`flex items-center gap-3 rounded border-l-[3px] px-3 py-3.5 text-sm transition hover:bg-raised
		hover:text-ink md:py-2 ${toneClasses}`}
>
	{#if step === undefined}
		<LineIcon kind={link.icon} class="h-4 w-4 shrink-0" />
		<span class="truncate">{link.label}</span>
	{:else}
		<FrameStepNumber number={step.number} isStartHere={step.isStartHere} />
		<span class="truncate"><span class="sr-only">Step {step.number}: </span>{link.label}</span>
		<FrameStepCount {step} />
	{/if}
</a>
