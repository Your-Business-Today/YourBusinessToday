<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { inWholePounds } from '$lib/legacyArchives/jbb/requests/wholePounds';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedLead } from '$lib/legacyArchives/jbb/sales/archivedLead';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { leads, emptyMessage }: { leads: ArchivedLead[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<ArchivedLead>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'lead', label: 'Lead' },
		{ key: 'property', label: 'Property', isWideOnly: true },
		{ key: 'work', label: 'The work', isWideOnly: true },
		{ key: 'foundBy', label: 'Found by', isWideOnly: true },
		{ key: 'stage', label: 'Stage' },
		{ key: 'value', label: 'Value', isFigure: true },
		{ key: 'owner', label: 'Owner', isWideOnly: true },
		{ key: 'captured', label: 'Captured', isWideOnly: true }
	];

	const whoOf = (lead: ArchivedLead) => [lead.contactName.trim() === '' ? '' : lead.companyName, lead.prospectKindName].filter(Boolean).join(' · ');
</script>

<RecordsTable label="Lead register" {columns} rows={leads} keyOf={(lead) => lead.leadId} hrefOf={(lead) => lead.href} {emptyMessage}>
	{#snippet cells(lead)}
		<RecordsCell kind="link" label="Ref"><a href={lead.href} class="font-mono hover:text-negative">{lead.reference}</a></RecordsCell>
		<RecordsCell label="Lead">
			<span class="block font-medium text-ink">{lead.name}</span>
			<span class="block text-xs text-ink-subtle">{whoOf(lead)}</span>
		</RecordsCell>
		<RecordsCell label="Property" isWideOnly>
			<span class="block">{keptTextOf(lead.propertyAddress)}</span>
			<span class="block text-xs text-ink-subtle">{lead.postcode}</span>
		</RecordsCell>
		<RecordsCell label="The work" isWideOnly>{keptTextOf(lead.summary)}</RecordsCell>
		<RecordsCell label="Found by" isWideOnly>{lead.foundBy}</RecordsCell>
		<RecordsCell kind="status" label="Stage"><Badge label={lead.stageName} tone={lead.stageTone} /></RecordsCell>
		<RecordsCell kind="figure" label="Value">{inWholePounds(lead.estimatedValue)}</RecordsCell>
		<RecordsCell label="Owner" isWideOnly>{lead.ownerName}</RecordsCell>
		<RecordsCell label="Captured" isWideOnly>{keptDateOf(lead.capturedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
