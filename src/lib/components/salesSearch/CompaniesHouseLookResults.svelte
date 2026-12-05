<script lang="ts">
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import OfficerResultList from '$lib/components/people/OfficerResultList.svelte';
	import ProspectResultTable from '$lib/components/clients/ProspectResultTable.svelte';
	import { searchHref } from '$lib/data/salesSearch/salesSearch';
	import type { CompaniesHouseLook } from '$lib/server/salesSearch/lookOnCompaniesHouse';

	let { look, words }: { look: CompaniesHouseLook; words: string } = $props();

	const { companies, officers } = $derived(look);
	const sameSearch = $derived(searchHref(words, true).split('?')[1]);
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Companies on Companies House</h2>
	{#if companies.length === 0}
		<EmptyState message="Companies House has no company of that name or number." />
	{:else}
		<ProspectResultTable {companies} addLeadAction={`?/addLead&${sameSearch}`} addWithDirectorsAction={`?/addLeadWithDirectors&${sameSearch}`} />
	{/if}
</section>
<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Directors on Companies House</h2>
	{#if officers.length === 0}
		<EmptyState message="Companies House has no officer of that name." />
	{:else}
		<OfficerResultList {officers} addAction={`?/addOfficer&${sameSearch}`} />
	{/if}
</section>
