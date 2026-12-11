<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import PayRunDayForm from '$lib/components/books/PayRunDayForm.svelte';
	import PayRunDraftForm from '$lib/components/books/PayRunDraftForm.svelte';
	import PayRunsTable from '$lib/components/books/PayRunsTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const payRunsTitle = framePageLabels.payRuns;
	const { booksOrganisation, draft, runs } = $derived(data);
	const pressMessage = $derived(form?.pressMessage);
</script>

<svelte:head>
	<title>{payRunsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={payRunsTitle}>
	<p class="text-sm text-ink-subtle">
		Choose the day {booksOrganisation.name} pays on and tick the payees to pay: each one's approved bills due by then go in the
		run. A held or unapproved bill never does, and nothing is paid until a director approves the run.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Draw up a run">
		<PayRunDayForm payOn={draft.payOn} />
		{#key draft.payOn}
			<PayRunDraftForm {draft} />
		{/key}
	</DashboardPanel>
	<DashboardPanel title="Pay runs">
		<PayRunsTable {runs} organisationId={booksOrganisation.id} />
	</DashboardPanel>
</div>
