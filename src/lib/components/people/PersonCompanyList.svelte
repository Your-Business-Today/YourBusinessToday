<script lang="ts">
	import PersonCompanyCard from './PersonCompanyCard.svelte';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import type { PipelineFirmLink } from '$lib/data/changes/officerChanges';
	import type { GroupParent } from '$lib/server/clients/listGroupParents';
	import type { PersonCompany } from '$lib/server/people/getCompaniesForPerson';

	let {
		companies,
		parents,
		pipelineFirms,
		canImport
	}: { companies: PersonCompany[]; parents: GroupParent[]; pipelineFirms: PipelineFirmLink[]; canImport: boolean } = $props();
</script>

<section class="flex flex-col gap-4">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<h2 class="font-display text-xl">Companies</h2>
		{#if canImport}
			<a href="?import=companies" class={quietButtonClasses}>Import their other companies</a>
		{/if}
	</div>
	{#each pipelineFirms as firm (firm.companyNumber)}
		<p class="text-sm text-ink-subtle">On the Pipeline: <a href={firm.href} class="text-positive hover:underline">{firm.name}</a></p>
	{/each}
	{#if companies.length === 0}
		<p class="text-sm text-ink-subtle">No company yet.</p>
	{/if}
	{#each companies as company (company.contactId)}
		<PersonCompanyCard {company} {parents} />
	{/each}
</section>
