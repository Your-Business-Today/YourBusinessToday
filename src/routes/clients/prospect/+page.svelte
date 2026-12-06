<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import ProspectResultTable from '$lib/components/clients/ProspectResultTable.svelte';
	import ProspectSearchForm from '$lib/components/clients/ProspectSearchForm.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';

	let { data, form } = $props();

	const { search, companies } = $derived(data);
	const searchQuery = $derived(
		search === null
			? ''
			: `&sicCodes=${encodeURIComponent(search.sicCodes.join(','))}&location=${encodeURIComponent(search.location)}`
	);
	const addLeadAction = $derived(`?/addLead${searchQuery}`);
	const addWithDirectorsAction = $derived(`?/addLeadWithDirectors${searchQuery}`);
</script>

<svelte:head>
	<title>Prospect on Companies House — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href="/leads" class="inline-flex items-center gap-1 font-display text-sm text-ink-subtle hover:text-ink"><LineIcon kind="arrowLeft" class="h-4 w-4 shrink-0" />Leads</a>
		<PageTitle>Search Companies House</PageTitle>
		<p class="text-ink-muted">
			Every active UK company in a sector and a place, ready to become a lead.
		</p>
	</div>
	{#if !data.isConfigured}
		<FormErrorNote
			message="Companies House search needs COMPANIES_HOUSE_API_KEY on the server before it can run."
		/>
	{:else}
		<ProspectSearchForm {search} />
	{/if}
	{#if form?.message !== undefined}
		<p class="text-sm text-ink-muted">
			{form.message}
			{#if form.clientId !== undefined}
				<a href={`/clients/${form.clientId}`} class="text-positive hover:underline">Open the company</a>
			{/if}
		</p>
	{/if}
	{#if companies !== null && companies.length === 0}
		<EmptyState message="No active companies matched. Try a broader location or another SIC code." />
	{/if}
	{#if companies !== null && companies.length > 0}
		<ProspectResultTable {companies} {addLeadAction} {addWithDirectorsAction} />
	{/if}
</div>
