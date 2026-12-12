<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { LedgerAccountRow } from '$lib/data/books/page/chartRows';
	import AddLedgerAccountModal from './AddLedgerAccountModal.svelte';
	import LedgerAccountCell from './LedgerAccountCell.svelte';

	let { accounts }: { accounts: LedgerAccountRow[] } = $props();

	let isAdding = $state(false);
	const columns: RecordsColumn<LedgerAccountRow>[] = [
		{ key: 'code', label: 'Code', sortValue: (account) => account.code },
		{ key: 'name', label: 'Name', sortValue: (account) => account.name },
		{ key: 'kind', label: 'Kind', sortValue: (account) => account.accountType, isWideOnly: true },
		{ key: 'standing', label: 'Standing', isWideOnly: true },
		{ key: 'change', label: 'Change' }
	];
</script>

<DashboardPanel title="Chart of accounts" count={accounts.length}>
	{#snippet actions()}
		<Button onclick={() => (isAdding = true)}>Add an account</Button>
	{/snippet}
	<RecordsTable label="Chart of accounts" {columns} rows={accounts} keyOf={(account) => account.id} emptyMessage="The chart holds no accounts yet." isDense>
		{#snippet cells(account)}
			<RecordsCell label="Code">{account.code}</RecordsCell>
			<RecordsCell label="Name">{account.name}</RecordsCell>
			<RecordsCell label="Kind" isWideOnly>{account.accountType}</RecordsCell>
			<RecordsCell label="Standing" isWideOnly>{account.isArchived ? 'Archived' : 'In use'}</RecordsCell>
			<RecordsCell kind="actions" label="Change"><LedgerAccountCell {account} /></RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
<AddLedgerAccountModal bind:isOpen={isAdding} />
