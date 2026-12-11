<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayRunApprovalPanel from '$lib/components/books/PayRunApprovalPanel.svelte';
	import PayRunLinesTable from '$lib/components/books/PayRunLinesTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { booksPayRunsPathOf } from '$lib/data/books/page/booksPaths';

	let { data, form } = $props();

	const { booksOrganisation, run, lines, canApprove } = $derived(data);
	const runTitle = $derived(`Pay run for ${formatBritishDate(run.payOn)}`);
	const crumbs = $derived([{ label: framePageLabels.payRuns, href: booksPayRunsPathOf(booksOrganisation.id) }]);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{runTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={runTitle}>
	<p class="text-sm text-ink-subtle">Each bill in the run. Nothing is marked paid until a director approves it.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<PayRunApprovalPanel {run} {lines} {canApprove} />
	<DashboardPanel title="Bills in the run">
		<PayRunLinesTable {lines} />
	</DashboardPanel>
</div>
