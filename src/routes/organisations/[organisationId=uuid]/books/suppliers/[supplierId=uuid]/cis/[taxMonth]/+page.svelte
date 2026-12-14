<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CisPaymentsTable from '$lib/components/books/CisPaymentsTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { describeCisRegistration } from '$lib/data/books/cis/describeCisRegistration';
	import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { booksSuppliersPathOf } from '$lib/data/books/page/booksPaths';
	import { booksCostPathOf } from '$lib/data/books/page/cisPaths';

	let { data } = $props();

	const { booksOrganisation, statement, supplierHref } = $derived(data);
	const { subcontractorName, taxMonth, registration, payments, totals } = $derived(statement);
	const title = $derived(`CIS statement for ${subcontractorName}`);
	const crumbs = $derived([
		{ label: framePageLabels.suppliers, href: booksSuppliersPathOf(booksOrganisation.id) },
		{ label: subcontractorName, href: supplierHref }
	]);
	const costHrefOf = (expenseId: string) => booksCostPathOf(booksOrganisation.id, expenseId);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		{booksOrganisation.name}'s payment and deduction statement for the tax month {describeTaxMonth(taxMonth)}: {describeCisRegistration(registration)}.
	</p>
	<p class="text-sm text-ink-subtle">
		Gross paid {formatPoundsAndPence(totals.gross)}, of which materials {formatPoundsAndPence(totals.materials)}; CIS deducted {formatPoundsAndPence(totals.deduction)}; paid to them {formatPoundsAndPence(totals.paidNet)}.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="Payments" count={payments.length}>
		<CisPaymentsTable {payments} hrefOf={costHrefOf} />
	</DashboardPanel>
</div>
