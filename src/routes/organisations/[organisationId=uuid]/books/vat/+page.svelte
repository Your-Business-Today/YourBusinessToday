<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksPeriodForm from '$lib/components/books/BooksPeriodForm.svelte';
	import VatBoxesTable from '$lib/components/books/VatBoxesTable.svelte';
	import FiledVatReturnsTable from '$lib/components/books/FiledVatReturnsTable.svelte';
	import MarkVatReturnFiledForm from '$lib/components/books/MarkVatReturnFiledForm.svelte';
	import HmrcVatStanding from '$lib/components/books/HmrcVatStanding.svelte';
	import VatObligationsTable from '$lib/components/books/VatObligationsTable.svelte';
	import SendVatReturnForm from '$lib/components/books/SendVatReturnForm.svelte';
	import HmrcVatBalances from '$lib/components/books/HmrcVatBalances.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';

	let { data } = $props();

	const title = framePageLabels.vatReturns;
	const { booksOrganisation, period, boxLines, filedAt, canMarkFiled, refusal, filedReturns, hmrc } = $derived(data);
	const { notSetUp, connection, obligations, balances, isPeriodExpected } = $derived(hmrc);
	const canSend = $derived(canMarkFiled && connection !== null && isPeriodExpected);
	const standing = $derived(filedAt === null ? 'Not marked filed.' : `Marked filed at ${filedAt}; nothing dated in the period can change.`);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} {title}>
	<p class="text-sm text-ink-subtle">
		The nine boxes of {booksOrganisation.name}'s VAT return for {formatBritishDate(period.start)} to {formatBritishDate(period.end)}, worked from the books
		under the standard scheme. {standing}
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<BooksPeriodForm start={period.start} end={period.end} />
	<DashboardPanel title="The nine boxes" errorMessage={refusal ?? ''}>
		<VatBoxesTable {boxLines} />
		{#if canSend}
			<SendVatReturnForm {period} />
		{/if}
		{#if canMarkFiled}
			<MarkVatReturnFiledForm {period} />
		{/if}
	</DashboardPanel>
	<DashboardPanel title="HMRC" count={obligations.length}>
		<HmrcVatStanding organisationId={booksOrganisation.id} {notSetUp} {connection} />
		<VatObligationsTable {obligations} />
	</DashboardPanel>
	{#if connection !== null}
		<HmrcVatBalances {balances} />
	{/if}
	<DashboardPanel title="Filed VAT returns" count={filedReturns.length}>
		<FiledVatReturnsTable {filedReturns} />
	</DashboardPanel>
</div>
