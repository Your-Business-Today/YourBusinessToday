<script lang="ts">
	import AgentGreetingState from '$lib/components/admin/phoneLines/AgentGreetingState.svelte';
	import AgentPushList from '$lib/components/admin/phoneLines/AgentPushList.svelte';
	import ClosureForm from '$lib/components/admin/phoneLines/ClosureForm.svelte';
	import PhoneLineDetails from '$lib/components/admin/phoneLines/PhoneLineDetails.svelte';
	import PhoneLineForm from '$lib/components/admin/phoneLines/PhoneLineForm.svelte';
	import LineReceptionistPanel from '$lib/components/admin/phoneLines/LineReceptionistPanel.svelte';
	import PutThroughForm from '$lib/components/admin/phoneLines/PutThroughForm.svelte';
	import RecentCallsTable from '$lib/components/admin/phoneLines/RecentCallsTable.svelte';
	import RingingForm from '$lib/components/admin/phoneLines/RingingForm.svelte';
	import TeamMailboxForm from '$lib/components/admin/phoneLines/TeamMailboxForm.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { data, form } = $props();

	const lines = $derived(data.lines);
	const hasLines = $derived(lines.length > 0);
</script>

<svelte:head>
	<title>Phone lines — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/admin" class="font-display text-xs text-ink-subtle underline transition hover:text-ink">Admin</a>
		<PageTitle>Phone lines</PageTitle>
		<p class="text-ink-muted">
			Each client line YBT runs: the company it answers for, the mailbox its calls go to, how it is answered, who
			rings first and who callers may be put through to. A changed greeting reaches Ellie only once an administrator approves its push, and never over a change made in Vapi meanwhile. A line rings the team first only once its number sends its calls to
			YBT; until then the live line runs as it did.
		</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	{#each lines as line (line.id)}
		<DashboardPanel title={`${line.lineCode}, ${line.name}`} isPadded>
			<PhoneLineDetails {line} />
			<div class="mt-4"><AgentGreetingState {line} /></div>
			<div class="mt-4"><LineReceptionistPanel {line} chatbots={data.chatbots} projects={data.projects} /></div>
			<details class="mt-4">
				<summary class="cursor-pointer font-display text-sm font-semibold text-ink-subtle">Change how it rings the team</summary>
				<div class="pt-4"><RingingForm {line} /></div>
			</details>
		</DashboardPanel>
	{:else}
		<DashboardPanel title="Lines" isPadded>
			<EmptyState message="No phone line is held yet. Set one up below." />
		</DashboardPanel>
	{/each}
	<DashboardPanel title="Set up a line" isPadded>
		<PhoneLineForm companies={data.companies} />
	</DashboardPanel>
	{#if hasLines}
		<DashboardPanel title="Pushes to Ellie" isPadded>
			<AgentPushList pushes={data.pushes} />
		</DashboardPanel>
		<DashboardPanel title="Latest calls" isPadded>
			<RecentCallsTable calls={data.calls} />
		</DashboardPanel>
		<DashboardPanel title="Add someone callers may be put through to" isPadded>
			<PutThroughForm {lines} />
		</DashboardPanel>
		<DashboardPanel title="Close a line for some days" isPadded>
			<ClosureForm {lines} />
		</DashboardPanel>
		<DashboardPanel title="Give a team its own mailbox" isPadded>
			<TeamMailboxForm {lines} />
		</DashboardPanel>
	{/if}
</div>
