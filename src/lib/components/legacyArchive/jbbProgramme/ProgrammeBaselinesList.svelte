<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { takenLineOf, type ProgrammeBaseline } from '$lib/legacyArchives/jbb/programme/programmeBaselines';

	let { baselines }: { baselines: ProgrammeBaseline[] } = $props();

	const currentBaselineId = $derived(baselines[0]?.programmeBaselineId ?? '');
</script>

{#if baselines.length > 0}
	<ul class="space-y-1.5 px-6 py-4">
		{#each baselines as baseline (baseline.programmeBaselineId)}
			<li class="flex flex-wrap items-center gap-2">
				<span class="text-sm text-ink">{baseline.label}</span>
				{#if baseline.programmeBaselineId === currentBaselineId}
					<Badge label="current yardstick" tone="progress" />
				{/if}
				<span class="text-xs text-ink-subtle">{takenLineOf(baseline)}</span>
			</li>
		{/each}
	</ul>
	<p class="px-6 pb-4 text-xs text-ink-subtle">Movement is measured against the latest baseline.</p>
{/if}
{#if baselines.length === 0}
	<p class="px-6 py-4 text-sm text-ink-subtle">No baseline was taken.</p>
{/if}
