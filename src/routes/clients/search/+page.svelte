<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import CompaniesHouseLookResults from '$lib/components/salesSearch/CompaniesHouseLookResults.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FoundRecordsTable from '$lib/components/salesSearch/FoundRecordsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SalesSearchBox from '$lib/components/salesSearch/SalesSearchBox.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { searchHref } from '$lib/data/salesSearch/salesSearch';

	let { data, form } = $props();

	const { words, found, look } = $derived(data);
	const hasSearched = $derived(words !== '' && data.notice === null);
	const canLookFurther = $derived(hasSearched && look === null);
</script>

<svelte:head>
	<title>Search — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-4">
		<PageTitle>Search</PageTitle>
		<SalesSearchBox {words} />
	</div>
	<FormOutcomeNote message={form?.message} />
	<FormErrorNote message={form?.message === undefined ? data.notice : null} />
	{#if hasSearched}
		<DashboardPanel title="Ours" count={found.length}>
			<FoundRecordsTable {found} emptyMessage={`Nothing on the Pipeline, Leads, Clients or People matches “${words}”.`} />
		</DashboardPanel>
	{/if}
	{#if canLookFurther}
		<div class="flex flex-wrap items-center gap-3">
			<p class="text-sm text-ink-subtle">Not there? A firm or a director can be added from Companies House.</p>
			<a href={searchHref(words, true)} class={quietButtonClasses}>Look on Companies House</a>
		</div>
	{/if}
	{#if look !== null}
		<CompaniesHouseLookResults {look} {words} />
	{/if}
</div>
