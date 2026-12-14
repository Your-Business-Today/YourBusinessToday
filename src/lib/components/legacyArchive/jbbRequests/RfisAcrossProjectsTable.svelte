<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RequestStatusPill from './RequestStatusPill.svelte';
	import { daysOutOf, keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { inWholePounds } from '$lib/legacyArchives/jbb/requests/wholePounds';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import type { RfiOnProject } from '$lib/server/legacyArchives/jbb/requests/archivedRequestsReader';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rfis }: { rfis: RfiOnProject[] } = $props();

	const columns: RecordsColumn<RfiOnProject>[] = [
		{ key: 'project', label: 'Project' },
		{ key: 'reference', label: 'Ref', isWideOnly: true },
		{ key: 'subject', label: 'Subject' },
		{ key: 'drawing', label: 'Drawing / Detail', isWideOnly: true },
		{ key: 'issued', label: 'Issued', isWideOnly: true },
		{ key: 'due', label: 'Response Due', isWideOnly: true },
		{ key: 'daysOut', label: 'Days Out', isFigure: true, isWideOnly: true },
		{ key: 'value', label: 'Value', isFigure: true, isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
</script>

<RecordsTable label="RFIs" {columns} rows={rfis} keyOf={(rfi) => rfi.requestId} hrefOf={requestHrefOf} emptyMessage="No RFIs recorded.">
	{#snippet cells(rfi)}
		<RecordsCell label="Project">
			<span class="flex flex-col">{rfi.projectName}<span class="font-mono text-xs text-ink-subtle">{rfi.projectReference}</span></span>
		</RecordsCell>
		<RecordsCell kind="link" label="Ref" isWideOnly><a href={requestHrefOf(rfi)} class="font-mono hover:text-negative">{rfi.reference}</a></RecordsCell>
		<RecordsCell label="Subject">
			<span class="inline-flex flex-wrap items-center gap-2">
				<span class="font-mono text-xs text-ink-subtle md:hidden">{rfi.reference}</span>
				{rfi.title}
				{#if rfi.impliesVariation}<Badge label="Variation" tone="warning" />{/if}
			</span>
		</RecordsCell>
		<RecordsCell label="Drawing / Detail" isWideOnly>{keptTextOf(rfi.drawingRef)}</RecordsCell>
		<RecordsCell label="Issued" isWideOnly>{keptDateOf(rfi.issuedOn)}</RecordsCell>
		<RecordsCell label="Response Due" isWideOnly>{keptDateOf(rfi.responseDue)}</RecordsCell>
		<RecordsCell kind="figure" label="Days Out" isWideOnly tone={rfi.isOverdue ? 'negative' : 'plain'}>
			<span class={rfi.isOverdue ? 'font-semibold' : ''}>{daysOutOf(rfi)}</span>
		</RecordsCell>
		<RecordsCell kind="figure" label="Value" isWideOnly>{inWholePounds(rfi.value)}</RecordsCell>
		<RecordsCell kind="status" label="Status"><RequestStatusPill request={rfi} /></RecordsCell>
	{/snippet}
</RecordsTable>
