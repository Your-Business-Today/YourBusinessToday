<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import type { CostCentreRow } from '$lib/data/books/page/chartRows';
	import CostCentreCell from './CostCentreCell.svelte';

	let { costCentres, projects }: { costCentres: CostCentreRow[]; projects: BillingChoice[] } = $props();

	const tracker = new FormTracker({ doneNotice: 'Cost centre added' });
	const columns: RecordsColumn<CostCentreRow>[] = [
		{ key: 'name', label: 'Name', sortValue: (costCentre) => costCentre.name },
		{ key: 'standing', label: 'Standing', isWideOnly: true },
		{ key: 'change', label: 'Project and archiving' }
	];
</script>

<DashboardPanel title="Cost centres" count={costCentres.length}>
	<form method="POST" action="?/addCostCentre" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-2 p-4">
		<input type="text" name="name" required placeholder="Its name" aria-label="A new cost centre's name" class="min-w-0 flex-1 sm:max-w-sm" />
		<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Adding…">Add a cost centre</Button>
		<FormErrorNote message={tracker.errorMessage} />
	</form>
	<RecordsTable label="Cost centres" {columns} rows={costCentres} keyOf={(costCentre) => costCentre.id} emptyMessage="No cost centre yet." isDense>
		{#snippet cells(costCentre)}
			<RecordsCell label="Name">{costCentre.name}</RecordsCell>
			<RecordsCell label="Standing" isWideOnly>{costCentre.isArchived ? 'Archived' : 'In use'}</RecordsCell>
			<RecordsCell kind="actions" label="Project and archiving"><CostCentreCell {costCentre} {projects} /></RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
