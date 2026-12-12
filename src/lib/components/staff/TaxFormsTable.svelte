<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { staffDocumentKindLabels } from '$lib/data/staff/staffRules';
	import { noTaxForms, taxFormsTitle } from './payslipWords';
	import type { StaffDocument } from '$lib/data/staff/staffDocument';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { forms, formHref }: { forms: StaffDocument[]; formHref: (form: StaffDocument) => string } = $props();

	const columns: RecordsColumn<StaffDocument>[] = [
		{ key: 'kind', label: 'Form' },
		{ key: 'title', label: 'Called' },
		{ key: 'kept', label: 'Kept' }
	];
</script>

<RecordsTable label={taxFormsTitle} {columns} rows={forms} keyOf={(form) => form.id} emptyMessage={noTaxForms} isCardsOnPhone>
	{#snippet cells(form)}
		<RecordsCell kind="status" label="Form">{staffDocumentKindLabels[form.kind]}</RecordsCell>
		<RecordsCell kind="link" label="Called" href={formHref(form)}>{form.title}</RecordsCell>
		<RecordsCell kind="figure" label="Kept">{formatUkDateTime(form.recordedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
