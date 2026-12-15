<script lang="ts">
	import BuildingControlFileRows from './BuildingControlFileRows.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { caseFileDetailOf } from '$lib/legacyArchives/jbb/buildingControl/inspectionFacts';
	import type { ArchivedBuildingControlFile } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';

	let { files }: { files: ArchivedBuildingControlFile[] } = $props();

	const emptyMessage = "No documents on the case yet — the notice, the decision, the trades' certificates and the completion paperwork belong here.";
</script>

<DashboardPanel>
	<h2 class="px-6 pt-4 text-base font-semibold text-ink">Documents</h2>
	<BuildingControlFileRows {files} detailOf={caseFileDetailOf} {emptyMessage} />
</DashboardPanel>
