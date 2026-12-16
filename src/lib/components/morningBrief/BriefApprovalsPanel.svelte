<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { briefWords } from './morningBriefWords';
	import type { BriefApproval } from '$lib/data/morningBrief/morningBrief';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { approvals }: { approvals: BriefApproval[] } = $props();

	const columns: RecordsColumn<BriefApproval>[] = [
		{ key: 'kind', label: 'Kind', sortValue: (approval) => approval.kind },
		{ key: 'name', label: 'Waiting', sortValue: (approval) => approval.name }
	];
</script>

<DashboardPanel title={briefHeadings.approvals} count={approvals.length}>
	<RecordsTable label={briefHeadings.approvals} {columns} rows={approvals} keyOf={(approval) => `${approval.kind}-${approval.name}`} emptyMessage={briefWords.nothingWaiting} isCardsOnPhone>
		{#snippet cells(approval)}
			<RecordsCell kind="status" label="Kind">{approval.kind}</RecordsCell>
			<RecordsCell kind="link" label="Waiting" href={approval.href}>{approval.name}</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
