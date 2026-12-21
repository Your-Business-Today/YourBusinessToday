<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CallFailureOverview from '$lib/components/organisations/calls/CallFailureOverview.svelte';
	import CallGapsNote from '$lib/components/organisations/calls/CallGapsNote.svelte';
	import FailureKindsTable from '$lib/components/organisations/calls/FailureKindsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Failed calls';
	const { organisation, reading } = $derived(data);
	const { period, summary, gaps } = $derived(reading);
	const { overview, kinds } = $derived(summary);
	const callsCrumb = $derived({ label: 'Calls', href: organisationHref(organisation.id, organisationPages.calls) });
</script>

<svelte:head>
	<title>{title} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[callsCrumb]} {title}>
	<p class="text-sm text-ink-subtle">
		{formatBritishDate(period.firstDay)} to {formatBritishDate(period.lastDay)}, UK time: the calls the voice agent took on {organisation.name}’s lines.
		A call failed when it ended any way but as designed. The line’s mailbox is emailed the same day a call fails, or a line takes no call all working day.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<CallGapsNote {gaps} />
	<CallFailureOverview {overview} />
	<DashboardPanel title="How calls failed" count={kinds.length}>
		<FailureKindsTable {kinds} />
	</DashboardPanel>
</div>
