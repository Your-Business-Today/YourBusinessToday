<script lang="ts">
	import PhoneLineDetails from '$lib/components/admin/phoneLines/PhoneLineDetails.svelte';
	import PhoneLineForm from '$lib/components/admin/phoneLines/PhoneLineForm.svelte';
	import PutThroughForm from '$lib/components/admin/phoneLines/PutThroughForm.svelte';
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
			Each client line YBT runs: the company it answers for, the mailbox its calls go to, how it is answered and who
			callers may be put through to. Holding a line here changes nothing on the live line.
		</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	{#each lines as line (line.id)}
		<DashboardPanel title={`${line.lineCode}, ${line.name}`} isPadded>
			<PhoneLineDetails {line} />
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
		<DashboardPanel title="Add someone callers may be put through to" isPadded>
			<PutThroughForm {lines} />
		</DashboardPanel>
		<DashboardPanel title="Give a team its own mailbox" isPadded>
			<TeamMailboxForm {lines} />
		</DashboardPanel>
	{/if}
</div>
