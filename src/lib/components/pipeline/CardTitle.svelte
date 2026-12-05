<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { sendingStatuses, type SendingStatus } from '$lib/data/approachRanking/readyRanking';
	import type { ProspectSummary } from '$lib/data/prospectSummary/prospectSummary';

	let { name, summary, status }: { name: string; summary: ProspectSummary | null; status: SendingStatus | null } = $props();

	const kindOfBusiness = $derived(summary === null ? '' : summary.kindOfBusiness);
</script>

<div class="flex min-w-0 flex-col">
	<div class="flex min-w-0 items-center gap-3">
		<h2 class="min-w-0 truncate font-display text-xl font-semibold text-chalk">{name}</h2>
		{#if status !== null}
			<Badge label={status.label} tone={status.tone} hasDot={status === sendingStatuses.linedUp} />
		{/if}
	</div>
	<p class="text-xs text-chalk-subtle" hidden={kindOfBusiness === ''}>{kindOfBusiness}</p>
</div>
