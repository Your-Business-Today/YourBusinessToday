<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import AskedForTable from '$lib/components/organisations/calls/AskedForTable.svelte';
	import CallGapsNote from '$lib/components/organisations/calls/CallGapsNote.svelte';
	import CallsAtAGlance from '$lib/components/organisations/calls/CallsAtAGlance.svelte';
	import ReviewedCallsTable from '$lib/components/organisations/calls/ReviewedCallsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { organisationHref, organisationPages, weeklyCallReviewHref } from '$lib/components/organisations/organisationPages';
	import { headerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { organisation, review, neighbours } = $derived(data);
	const callsHref = $derived(organisationHref(organisation.id, organisationPages.calls));
	const callsCrumb = $derived({ label: 'Calls', href: callsHref });
	const title = $derived(`Week of ${formatBritishDate(review.week.monday)}`);
	const silentShare = $derived(`${review.glance.silent} of ${review.glance.calls} calls`);
</script>

<svelte:head>
	<title>Weekly call review — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[callsCrumb]} {title}>
	{#snippet actions()}
		{#if neighbours.earlier !== null}
			<a href={weeklyCallReviewHref(organisation.id, neighbours.earlier)} class={headerButtonClasses}>Week before</a>
		{/if}
		{#if neighbours.later !== null}
			<a href={weeklyCallReviewHref(organisation.id, neighbours.later)} class={headerButtonClasses}>Week after</a>
		{/if}
	{/snippet}
	<p class="text-sm text-ink-subtle">
		Monday {formatBritishDate(review.week.monday)} to Sunday {formatBritishDate(review.week.sunday)}, UK time: the calls the voice agent answered on
		{organisation.name}’s lines. Caller numbers are in each call, not here.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<CallGapsNote gaps={review.gaps} />
	<CallsAtAGlance glance={review.glance} />
	<DashboardPanel title="Urgent" count={review.urgent.length}>
		<ReviewedCallsTable label="Urgent" calls={review.urgent} {callsHref} emptyMessage="No urgent calls." />
	</DashboardPanel>
	<DashboardPanel title="Needs a call back" count={review.callBack.length}>
		<ReviewedCallsTable label="Needs a call back" calls={review.callBack} {callsHref} emptyMessage="Nothing waiting on a call back." />
	</DashboardPanel>
	<DashboardPanel title="Who callers asked for" count={review.askedFor.length}>
		<AskedForTable askedFor={review.askedFor} />
	</DashboardPanel>
	<DashboardPanel title="Sales calls and recorded messages" count={review.noise.length}>
		<ReviewedCallsTable label="Sales calls and recorded messages" calls={review.noise} {callsHref} emptyMessage="None." />
	</DashboardPanel>
	<DashboardPanel title="Hung up before speaking" isPadded>
		<p class="text-sm text-ink">{silentShare}. A high number here can mean callers are put off by the greeting.</p>
	</DashboardPanel>
</div>
