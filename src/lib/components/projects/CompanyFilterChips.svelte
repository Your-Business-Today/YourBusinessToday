<script lang="ts">
	import { filterChipClasses } from './filterChipClasses';
	import { companyHrefOn, hasCompaniesToChoose, projectsPath, type CompanyFilter } from '$lib/data/companyFilter';

	let {
		filter,
		path = projectsPath,
		everyCompanyLabel = null
	}: { filter: CompanyFilter; path?: string; everyCompanyLabel?: string | null } = $props();

	const isChoosable = $derived(hasCompaniesToChoose(filter));
	const isEveryCompanyChosen = $derived(filter.chosenId === null);
</script>

{#if isChoosable}
	<div role="group" aria-label="Filter by company" class="flex flex-wrap items-center gap-2">
		<span class="text-xs text-chalk-subtle">Company</span>
		{#if everyCompanyLabel !== null}
			<a href={path} aria-current={isEveryCompanyChosen ? 'page' : undefined} class={filterChipClasses(isEveryCompanyChosen)}>
				{everyCompanyLabel}
			</a>
		{/if}
		{#each filter.companies as company (company.id)}
			{@const isChosen = company.id === filter.chosenId}
			<a
				href={companyHrefOn(path, company)}
				aria-current={isChosen ? 'page' : undefined}
				class={filterChipClasses(isChosen)}
			>
				{company.name}
			</a>
		{/each}
	</div>
{/if}
