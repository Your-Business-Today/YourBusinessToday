<script lang="ts">
	import OrganisationRow from './OrganisationRow.svelte';
	import type { OrganisationSummary } from '$lib/server/organisations/getOrganisationsWithCounts';

	let { organisations }: { organisations: OrganisationSummary[] } = $props();
</script>

<ul class="divide-y divide-line rounded-md border border-line bg-surface">
	{#each organisations as organisation (organisation.id)}
		<OrganisationRow {organisation} />
	{/each}
</ul>
