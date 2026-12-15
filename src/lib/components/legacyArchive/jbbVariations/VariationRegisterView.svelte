<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RequestSearchBox from '../jbbRequests/RequestSearchBox.svelte';
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import VariationRegisterTable from './VariationRegisterTable.svelte';
	import type { VariationRegisterPage } from '$lib/server/legacyArchives/jbb/variations/variationRegisterPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register }: { register: VariationRegisterPage } = $props();

	const { project } = $derived(register);
	const searchPlaceholder = 'Search variations';
</script>

<svelte:head>
	<title>Variations: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: variations</PageTitle>
	<div class="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
		{#each register.tiles as tile (tile.label)}
			<StatTile label={tile.label} value={tile.value} caption={tile.note} />
		{/each}
	</div>
	<DashboardPanel>
		<div class="px-6 pt-2">
			<TabStrip tabs={register.statusChips} selectedKey={register.status} />
		</div>
		<RequestSearchBox action={register.registerHref} view={register.status} search={register.search} placeholder={searchPlaceholder} note={register.searchNote} />
		<VariationRegisterTable variations={register.variations} />
	</DashboardPanel>
	<p class="text-sm text-ink-subtle">Only approved variations are included on the valuation report; the rest stay here until they are.</p>
</div>
