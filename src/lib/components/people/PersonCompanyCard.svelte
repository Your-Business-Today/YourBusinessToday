<script lang="ts">
	import { companyPagePath } from '$lib/data/salesRegisters';
	import GroupUnderForm from '$lib/components/clients/GroupUnderForm.svelte';
	import StagePill from '$lib/components/clients/StagePill.svelte';
	import { panelClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import type { GroupParent } from '$lib/server/clients/listGroupParents';
	import type { PersonCompany } from '$lib/server/people/getCompaniesForPerson';

	let { company, parents }: { company: PersonCompany; parents: GroupParent[] } = $props();

	const researchHref = $derived(
		`/clients/research?clientId=${company.id}&query=${encodeURIComponent(company.website || company.name)}`
	);
	const profile = $derived(company.profile);
	const part = $derived(company.officerRole || company.role);
	const otherParents = $derived(parents.filter((parent) => parent.id !== company.id));
</script>

<article class={panelClasses}>
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div class="min-w-0">
			<p class="flex flex-wrap items-center gap-2 font-display">
				<a href={companyPagePath(company)} class="hover:text-negative">{company.name}</a>
				<StagePill stage={company.stage} />
			</p>
			<p class="text-xs text-ink-subtle">
				{[part, profile.companyNumber, profile.location].filter(Boolean).join(' · ')}
			</p>
			{#if company.parentName !== ''}
				<p class="text-xs text-ink-faint">Part of {company.parentName}</p>
			{/if}
		</div>
		<div class="flex flex-wrap items-center gap-3">
			{#if company.isResearched}
				<span class="text-xs text-positive">Researched</span>
			{:else}
				<span class="text-xs text-ink-faint">Not researched yet</span>
			{/if}
			<a href={researchHref} class={quietButtonClasses}>Ask your Claude to research</a>
		</div>
	</div>
	{#if company.parentName === ''}
		<GroupUnderForm clientId={company.id} parents={otherParents} />
	{/if}
</article>
