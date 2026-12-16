<script lang="ts">
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { programmeViewTabsOf, type ProgrammeViewCounts, type ProgrammeViewKey } from '$lib/legacyArchives/jbb/programme/programmeViews';

	let { projectId, view, counts }: { projectId: string; view: ProgrammeViewKey; counts: ProgrammeViewCounts } = $props();
</script>

<TabStrip tabs={programmeViewTabsOf(projectId, counts)} selectedKey={view} />
