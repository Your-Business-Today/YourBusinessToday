<script lang="ts">
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import OpenBatchPanel from '$lib/components/approaches/OpenBatchPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ReviewedBatchesTable from '$lib/components/approaches/ReviewedBatchesTable.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Approaches — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/leads" class="font-display text-sm text-chalk/50 hover:text-chalk">← Leads</a>
		<PageTitle>Approaches</PageTitle>
		<p class="text-chalk/70">
			A Claude drafts an approach for each firm YBT picked. Read the batch, take out any email that should not go, then approve or
			reject it as a whole. Every email carries a line to stop us writing again, and each one sent is logged on its lead.
		</p>
		<p class="text-chalk/70">Emails that have gone are in the <a href="/clients/outbox" class="text-chalk underline">Outbox</a>.</p>
	</div>
	<FormErrorNote message={form?.message ?? null} />
	<OpenBatchPanel batch={data.openBatch} approaches={data.approaches} />
	<AutomaticSendingPanel sending={data.sending} sentToday={data.sentToday} perDay={data.perDay} isAdmin={data.isAdmin} />
	<ReviewedBatchesTable batches={data.reviewedBatches} />
</div>
