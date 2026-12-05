<script lang="ts">
	import ChevronIcon from '$lib/components/site/ChevronIcon.svelte';
	import { coverageLevels, type CoverageLevel, type CoverageRow } from '$lib/data/coverage/coverageRows';

	let { row, isOpen, onToggle }: { row: CoverageRow; isOpen: boolean; onToggle: (key: string) => void } = $props();

	const indentClasses: Record<CoverageLevel, string> = {
		[coverageLevels.territory]: 'font-display text-base text-chalk',
		[coverageLevels.district]: 'pl-6 text-chalk',
		[coverageLevels.sector]: 'pl-16 text-chalk-muted'
	};
</script>

<div class={['flex items-center gap-2', indentClasses[row.level]]}>
	{#if row.isOpenable}
		<button type="button" aria-expanded={isOpen} aria-label={`${isOpen ? 'Close' : 'Open'} ${row.label}`} onclick={() => onToggle(row.key)} class="flex items-center gap-2 hover:text-signal">
			<ChevronIcon {isOpen} />
			<span>{row.label}</span>
		</button>
	{:else}
		<span>{row.label}</span>
	{/if}
	{#if row.detail !== ''}
		<span class="text-sm font-normal text-chalk-subtle">{row.detail}</span>
	{/if}
	{#if row.href !== null}
		<a href={row.href} class="text-sm font-normal text-signal hover:underline">Open</a>
	{/if}
</div>
