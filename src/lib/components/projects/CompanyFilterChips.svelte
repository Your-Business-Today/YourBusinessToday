<script lang="ts">
	import { filterChipClasses } from './filterChipClasses';
	import { hasCompaniesToChoose, projectsHrefFor, type CompanyFilter } from '$lib/data/companyFilter';

	let { filter }: { filter: CompanyFilter } = $props();

	const isChoosable = $derived(hasCompaniesToChoose(filter));
</script>

{#if isChoosable}
	<div role="group" aria-label="Filter by company" class="flex flex-wrap items-center gap-2">
		<span class="text-xs text-chalk-subtle">Company</span>
		{#each filter.companies as company (company.id)}
			{@const isChosen = company.id === filter.chosenId}
			<a
				href={projectsHrefFor(company)}
				aria-current={isChosen ? 'page' : undefined}
				class={filterChipClasses(isChosen)}
			>
				{company.name}
			</a>
		{/each}
	</div>
{/if}
