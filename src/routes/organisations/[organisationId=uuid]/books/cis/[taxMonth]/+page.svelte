<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import BooksPressButton from '$lib/components/books/BooksPressButton.svelte';
	import CisReturnLinesTable from '$lib/components/books/CisReturnLinesTable.svelte';
	import CisHmrcPanel from '$lib/components/books/CisHmrcPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate, formatUkDateTime } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';
	import { describeCisContractor } from '$lib/data/books/cis/describeCisReturnMonths';
	import { booksSupplierPathOf } from '$lib/data/books/page/booksPaths';
	import { booksCisReturnsPathOf } from '$lib/data/books/page/cisPaths';

	let { data, form } = $props();

	const { booksOrganisation, cisReturn, canMarkFiled, submission, canSendToHmrc, isWaitingForHmrc, transactionEngineNotSetUp } = $derived(data);
	const { taxMonth, contractor, lines, totals, isNil, returnDueOn, paymentDueOn, filed } = $derived(cisReturn);
	const title = $derived(`CIS300 for ${describeTaxMonth(taxMonth)}`);
	const crumbs = $derived([{ label: framePageLabels.cisReturns, href: booksCisReturnsPathOf(booksOrganisation.id) }]);
	const supplierHrefOf = (supplierId: string) => booksSupplierPathOf(booksOrganisation.id, supplierId);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		{isNil ? 'A nil return.' : `Gross paid ${formatPoundsAndPence(totals.gross)}, of which materials ${formatPoundsAndPence(totals.materials)}.`}
		CIS due to HMRC: {formatPoundsAndPence(totals.deduction)}, by {formatBritishDate(paymentDueOn)} when paid electronically.
	</p>
	<p class="text-sm text-ink-subtle">
		{#if filed}
			Marked filed by {filed.markedFiledByName} on {formatUkDateTime(filed.markedFiledAt)}, so the month is locked.
		{:else}
			Not yet marked filed; due with HMRC by {formatBritishDate(returnDueOn)}.
		{/if}
	</p>
	<p class="text-sm text-ink-subtle">{describeCisContractor(contractor)}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Subcontractors paid" count={lines.length}>
		<CisReturnLinesTable {lines} hrefOf={supplierHrefOf} />
	</DashboardPanel>
	<CisHmrcPanel {submission} {canSendToHmrc} {isWaitingForHmrc} notSetUp={transactionEngineNotSetUp} {isNil} />
	{#if canMarkFiled}
		<DashboardPanel title="Filed with HMRC?">
			<div class="grid gap-3 p-6 text-sm">
				<p>Once you or your accountant have filed this return with HMRC, mark it filed here. Its totals are kept and the month is locked.</p>
				<BooksPressButton action="?/markCisReturnFiled" savingLabel="Marking…" look="primary">Mark filed</BooksPressButton>
			</div>
		</DashboardPanel>
	{/if}
</div>
