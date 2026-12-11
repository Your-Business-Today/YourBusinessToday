<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { approverRoleLabels, recordKindLabels, type RecordApprover } from '$lib/data/books/approvers/recordApprovers';
	import { approverPeopleInWords } from '$lib/data/books/approvers/describeRecordApprovers';
	import RecordApproverForm from './RecordApproverForm.svelte';

	let { approvers, canChoose }: { approvers: RecordApprover[]; canChoose: boolean } = $props();

	const columns: RecordsColumn<RecordApprover>[] = [
		{ key: 'kind', label: 'Record' },
		{ key: 'role', label: 'Approved by' },
		{ key: 'people', label: 'Who that is today' }
	];
	const fixedNote = 'Always a director';
</script>

<RecordsTable label="Who approves each kind of record" {columns} rows={approvers} keyOf={(approver) => approver.kind} isCardsOnPhone>
	{#snippet cells(approver)}
		<RecordsCell label="Record">{recordKindLabels[approver.kind]}</RecordsCell>
		<RecordsCell label="Approved by">
			{#if canChoose && !approver.isFixed}
				<RecordApproverForm {approver} />
			{:else}
				{approver.isFixed ? fixedNote : approverRoleLabels[approver.role]}
			{/if}
		</RecordsCell>
		<RecordsCell label="Who that is today">{approverPeopleInWords(approver)}</RecordsCell>
	{/snippet}
</RecordsTable>
