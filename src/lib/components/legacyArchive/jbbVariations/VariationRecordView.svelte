<script lang="ts">
	import ArchivedLabelledList from '$lib/components/legacyArchive/jbbProjects/ArchivedLabelledList.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import VariationHeader from '$lib/components/legacyArchive/jbbVariations/VariationHeader.svelte';
	import VariationLinesTable from '$lib/components/legacyArchive/jbbVariations/VariationLinesTable.svelte';
	import VariationMessages from '$lib/components/legacyArchive/jbbVariations/VariationMessages.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { variationDocumentOf, variationFactsOf } from '$lib/legacyArchives/jbb/variations/variationFacts';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ArchivedVariationRecord } from '$lib/server/legacyArchives/jbb/variations/archivedVariationRecordReader';

	let { record }: { record: ArchivedVariationRecord } = $props();

	const { variation, lines } = $derived(record);
</script>

<svelte:head>
	<title>{variation.displayNumber} {variation.title} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<VariationHeader {variation} />
	<DashboardPanel title="Document">
		<ArchivedLabelledList items={variationDocumentOf(variation)} />
	</DashboardPanel>
	<DashboardPanel title="Line items">
		<VariationLinesTable lines={lines.lines} total={lines.total} note={lines.note} />
	</DashboardPanel>
	<DashboardPanel title="Messages">
		<VariationMessages messages={record.messages} />
	</DashboardPanel>
	<DashboardPanel title="Details">
		<ArchivedLabelledList items={variationFactsOf(variation, record.selectedSubcontractor)} />
	</DashboardPanel>
</div>
