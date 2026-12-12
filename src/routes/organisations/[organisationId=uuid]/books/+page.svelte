<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksClosingForm from '$lib/components/books/BooksClosingForm.svelte';
	import FinalisePeriodForm from '$lib/components/books/FinalisePeriodForm.svelte';
	import LedgerPostingPanel from '$lib/components/books/LedgerPostingPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import BooksPeriodForm from '$lib/components/books/BooksPeriodForm.svelte';
	import StatementTable from '$lib/components/books/StatementTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { booksReportsPathOf } from '$lib/data/books/page/reportPaths';
	import { finalisedPeriodsPathOf } from '$lib/data/books/page/finalisedPeriodPaths';

	let { data, form } = $props();

	const reportsTitle = framePageLabels.reports;
	const { asked, period, statements, refusal, booksOrganisation, closing, journalChoices } = $derived(data);
	const closingMessage = $derived(form?.closingMessage ?? '');
	const finalisingMessage = $derived(form?.message ?? '');
	const pressMessage = $derived(form?.pressMessage);
	const tabs = $derived(statements.map(({ key, title }) => ({ key, label: title, count: null })));
	let pickedKey = $state('');
	const selectedKey = $derived(pickedKey === '' ? (tabs[0]?.key ?? '') : pickedKey);
	const shownStatement = $derived(statements.find((statement) => statement.key === selectedKey));
	const formStart = $derived(asked.periodStart ?? period?.start ?? '');
	const formEnd = $derived(asked.periodEnd ?? period?.end ?? '');
	const everyReportHref = $derived(booksReportsPathOf(booksOrganisation.id, asked));
</script>

<svelte:head>
	<title>{reportsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={reportsTitle}>
	<p class="text-sm text-ink-subtle">
		{booksOrganisation.name}'s accounts. Post a journal here, or your Claude posts the entries through the Your Business Today connector.
		<a href={everyReportHref} class="underline">Every report, to download</a>, aged debts and bills among them.
		<a href={finalisedPeriodsPathOf(booksOrganisation.id)} class="underline">Finalised periods</a>.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	{#if tabs.length > 0}
		<nav aria-label="Statements">
			<TabStrip {tabs} bind:selectedKey={() => selectedKey, (key) => (pickedKey = key)} />
		</nav>
	{/if}
	<div class="flex flex-wrap items-center justify-between gap-3">
		<p class="text-sm text-ink-subtle">{shownStatement?.caption}</p>
		<BooksPeriodForm start={formStart} end={formEnd} />
	</div>
	<BooksClosingForm closedInWords={closing.closedInWords} lastClosableMonth={closing.lastClosableMonth} message={closingMessage} />
	<FinalisePeriodForm lastClosableMonth={closing.lastClosableMonth} message={finalisingMessage} />
	<LedgerPostingPanel choices={journalChoices} />
	<DashboardPanel errorMessage={refusal ?? ''}>
		{#if shownStatement !== undefined}
			<div class="overflow-x-auto">
				<StatementTable statement={shownStatement} />
			</div>
		{/if}
	</DashboardPanel>
</div>
