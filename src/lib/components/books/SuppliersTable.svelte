<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { booksSupplierPathOf } from '$lib/data/books/page/booksPaths';
	import type { SupplierWithBills } from '$lib/data/books/suppliers/supplierRegister';
	import { supplierGroupLabels } from '$lib/data/books/suppliers/supplierRules';
	import { cisDeductionStatusLabels } from '$lib/data/books/cis/cisRegistrationRules';
	import { formatBritishDate } from '$lib/data/britishDate';

	let { suppliers, organisationId }: { suppliers: SupplierWithBills[]; organisationId: string } = $props();

	const emptyMessage = 'No supplier is on the register yet. Each one goes on with its first cost, or add one here.';
	const columns: RecordsColumn<SupplierWithBills>[] = [
		{ key: 'name', label: 'Supplier', sortValue: (supplier) => supplier.name },
		{ key: 'group', label: 'Group', sortValue: (supplier) => supplier.group },
		{ key: 'cis', label: 'CIS status', sortValue: (supplier) => supplier.cis?.deductionStatus ?? '' },
		{ key: 'email', label: 'Email', isWideOnly: true },
		{ key: 'bills', label: 'Bills', isFigure: true, sortValue: (supplier) => supplier.billCount },
		{ key: 'owed', label: 'Owed', isFigure: true, sortValue: (supplier) => supplier.owed }
	];
</script>

<RecordsTable label="Suppliers" {columns} rows={suppliers} keyOf={(supplier) => supplier.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(supplier)}
		<RecordsCell label="Supplier"><a href={booksSupplierPathOf(organisationId, supplier.id)} class="font-semibold underline">{supplier.name}</a></RecordsCell>
		<RecordsCell label="Group">{supplierGroupLabels[supplier.group]}</RecordsCell>
		<RecordsCell label="CIS status">
			{#if supplier.cis}{cisDeductionStatusLabels[supplier.cis.deductionStatus]}, verified {formatBritishDate(supplier.cis.verifiedOn)}{/if}
		</RecordsCell>
		<RecordsCell label="Email" isWideOnly>{supplier.email}</RecordsCell>
		<RecordsCell kind="figure" label="Bills">{supplier.billCount}</RecordsCell>
		<RecordsCell kind="figure" label="Owed">{formatPoundsAndPence(supplier.owed)}</RecordsCell>
	{/snippet}
</RecordsTable>
