<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import BooksSettingsForm from '$lib/components/books/BooksSettingsForm.svelte';
	import CostCentresPanel from '$lib/components/books/CostCentresPanel.svelte';
	import LedgerAccountsPanel from '$lib/components/books/LedgerAccountsPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const chartTitle = framePageLabels.chart;
	const { chart, booksOrganisation } = $derived(data);
	const pressMessage = $derived(form !== null && 'pressMessage' in form ? form.pressMessage : undefined);
</script>

<svelte:head>
	<title>{chartTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={chartTitle}>
	<p class="text-sm text-ink-subtle">The accounts the books post to, the cost centres lines are kept within, and what the books print on an invoice.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Books settings" isPadded>
		<BooksSettingsForm settings={chart.settings} />
	</DashboardPanel>
	<LedgerAccountsPanel accounts={chart.accounts} />
	<CostCentresPanel costCentres={chart.costCentres} projects={chart.projects} />
</div>
