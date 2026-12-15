<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { wholePoundsOf, numberOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { StrategyLead } from '$lib/legacyArchives/jbb/sales/strategyLead';

	let { leads }: { leads: StrategyLead[] } = $props();

	const columns: RecordsColumn<StrategyLead>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'lead', label: 'Lead' },
		{ key: 'property', label: 'Property', isWideOnly: true },
		{ key: 'stage', label: 'Stage' },
		{ key: 'value', label: 'Value', isFigure: true, isWideOnly: true },
		{ key: 'captured', label: 'Captured', isWideOnly: true }
	];
	const valueOf = (lead: StrategyLead) => (lead.estimatedValue === '' ? keptTextOf('') : wholePoundsOf(numberOf(lead.estimatedValue)));
</script>

<RecordsTable label="Leads this strategy found" {columns} rows={leads} keyOf={(lead) => lead.leadId} hrefOf={(lead) => lead.href} emptyMessage="None yet.">
	{#snippet cells(lead)}
		<RecordsCell kind="link" label="Ref"><a href={lead.href} class="font-mono text-xs whitespace-nowrap">{lead.reference}</a></RecordsCell>
		<RecordsCell label="Lead">
			<span class="block font-medium text-ink">{lead.headline}</span>
			{#if lead.summary !== ''}<span class="block max-w-sm truncate text-xs text-ink-subtle">{lead.summary}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Property" isWideOnly>
			<span class="block max-w-xs truncate">{keptTextOf(lead.propertyAddress)}</span>
			{#if lead.postcode !== ''}<span class="block text-xs text-ink-subtle">{lead.postcode}</span>{/if}
		</RecordsCell>
		<RecordsCell kind="status" label="Stage"><Badge label={lead.stageName} tone={lead.stageTone} /></RecordsCell>
		<RecordsCell kind="figure" label="Value" isWideOnly>{valueOf(lead)}</RecordsCell>
		<RecordsCell label="Captured" isWideOnly>{keptDateOf(lead.capturedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
