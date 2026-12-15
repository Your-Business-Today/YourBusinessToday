<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { caseFactsOf, caseSublineOf, type ArchivedBuildingControlCase } from '$lib/legacyArchives/jbb/buildingControl/buildingControlCase';

	let { buildingControlCase }: { buildingControlCase: ArchivedBuildingControlCase } = $props();
</script>

<DashboardPanel>
	<div class="flex flex-wrap items-center gap-3 px-6 pt-4">
		<h2 class="text-base font-semibold text-ink">{buildingControlCase.bodyName}</h2>
		<Badge label={buildingControlCase.statusName} tone={buildingControlCase.statusTone} />
	</div>
	<p class="px-6 pt-1 text-sm text-ink-subtle">{caseSublineOf(buildingControlCase)}</p>
	<ArchivedLabelledList items={caseFactsOf(buildingControlCase)} />
</DashboardPanel>
