<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import GivesBackList from '$lib/components/savings/GivesBackList.svelte';
	import MeetingSummary from '$lib/components/savings/MeetingSummary.svelte';
	import OfficeTasksTable from '$lib/components/savings/OfficeTasksTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';

	let { data } = $props();

	const invitation = $derived(data.invitation);
	const screen = $derived(data.screen);
	const firmName = $derived(invitation.firmName === '' ? invitation.toEmail : invitation.firmName);
	const leadAddress = $derived(invitation.clientId === null ? '/leads' : `/leads/${invitation.clientId}`);
</script>

<svelte:head>
	<title>{firmName}: savings — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href={leadAddress} class="inline-flex items-center gap-1 font-display text-sm text-ink-subtle hover:text-ink"><LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />The lead</a>
		<PageTitle>{firmName}</PageTitle>
		<MeetingSummary {invitation} />
	</div>
	<DashboardPanel title="Their business today and automated">
		<OfficeTasksTable tasks={screen.tasks} />
	</DashboardPanel>
	<DashboardPanel title="What it gives back" isPadded>
		<GivesBackList {screen} />
	</DashboardPanel>
</div>
