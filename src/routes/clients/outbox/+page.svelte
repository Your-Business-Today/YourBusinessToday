<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import OutboxTable from '$lib/components/approaches/OutboxTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { companyDetails } from '$lib/data/companyDetails';

	let { data } = $props();
	const { entries } = $derived(data);
</script>

<svelte:head>
	<title>Outbox — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/clients/approaches" class="font-display text-sm text-chalk/50 hover:text-chalk">← Approaches</a>
		<PageTitle>Outbox</PageTitle>
		<p class="text-chalk/70">
			Every approach email that has left a batch, the latest first. Each went from Your Business Today's own address, with replies
			coming back to {companyDetails.consultingEmail}, and is logged on the firm's lead. Open a subject to read what was sent.
		</p>
	</div>
	<DashboardPanel title="Sent" count={entries.length}>
		<OutboxTable {entries} />
	</DashboardPanel>
</div>
