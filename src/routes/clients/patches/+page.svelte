<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import CoverageTable from '$lib/components/clients/coverage/CoverageTable.svelte';
	import CreatePatchForm from '$lib/components/clients/patches/CreatePatchForm.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ReadingOrderTable from '$lib/components/clients/coverage/ReadingOrderTable.svelte';

	let { data, form } = $props();

	const { coverage, readingOrder } = $derived(data);
</script>

<svelte:head>
	<title>Territories — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<PageTitle>Territories</PageTitle>
		<p class="text-ink-muted">The ground being worked, by postcode district: how much of each has had its accounts read, and what was picked from it. The districts are read one at a time, in the reading order below: move one up or down to change what is read next. Redo reads a covered district again.</p>
	</div>
	<FormOutcomeNote message={form?.message} />
	<FormErrorNote message={form?.message === undefined ? data.notice : null} />
	<DashboardPanel title="Reading order" count={readingOrder.length}>
		<ReadingOrderTable rows={readingOrder} />
	</DashboardPanel>
	<DashboardPanel title="Coverage">
		<CoverageTable rows={coverage} />
	</DashboardPanel>
	<CreatePatchForm search={data.search} suggestion={data.suggestion} />
</div>
