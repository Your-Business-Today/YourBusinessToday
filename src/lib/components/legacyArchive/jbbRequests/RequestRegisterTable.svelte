<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RequestStatusPill from './RequestStatusPill.svelte';
	import { daysOutOf, keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { inWholePounds } from '$lib/legacyArchives/jbb/requests/wholePounds';
	import { requestHrefOf } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import type { ArchivedRequest } from '$lib/legacyArchives/jbb/requests/archivedRequest';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { requests, emptyMessage }: { requests: ArchivedRequest[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<ArchivedRequest>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'kind', label: 'Kind', isWideOnly: true },
		{ key: 'subject', label: 'Subject' },
		{ key: 'drawing', label: 'Drawing / Detail', isWideOnly: true },
		{ key: 'issued', label: 'Issued', isWideOnly: true },
		{ key: 'due', label: 'Response Due', isWideOnly: true },
		{ key: 'daysOut', label: 'Days Out', isFigure: true, isWideOnly: true },
		{ key: 'value', label: 'Value', isFigure: true, isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
</script>

<RecordsTable label="Requests" {columns} rows={requests} keyOf={(request) => request.requestId} hrefOf={requestHrefOf} {emptyMessage}>
	{#snippet cells(request)}
		<RecordsCell kind="link" label="Ref"><a href={requestHrefOf(request)} class="font-mono hover:text-negative">{request.reference}</a></RecordsCell>
		<RecordsCell label="Kind" isWideOnly><span title={request.kindLongName}>{request.kindShortName}</span></RecordsCell>
		<RecordsCell label="Subject">
			<span class="inline-flex flex-wrap items-center gap-2">
				{request.title}
				{#if request.isCriticalPath}<Badge label="Critical path" tone="negative" />{/if}
				{#if request.isMerged}<Badge label="Merged" tone="neutral" />{/if}
			</span>
		</RecordsCell>
		<RecordsCell label="Drawing / Detail" isWideOnly>{keptTextOf(request.drawingRef)}</RecordsCell>
		<RecordsCell label="Issued" isWideOnly>{keptDateOf(request.issuedOn)}</RecordsCell>
		<RecordsCell label="Response Due" isWideOnly>{keptDateOf(request.responseDue)}</RecordsCell>
		<RecordsCell kind="figure" label="Days Out" isWideOnly tone={request.isOverdue ? 'negative' : 'plain'}>
			<span class={request.isOverdue ? 'font-semibold' : ''}>{daysOutOf(request)}</span>
		</RecordsCell>
		<RecordsCell kind="figure" label="Value" isWideOnly>{inWholePounds(request.value)}</RecordsCell>
		<RecordsCell kind="status" label="Status"><RequestStatusPill {request} /></RecordsCell>
	{/snippet}
</RecordsTable>
