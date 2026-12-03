<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FindingRow from './FindingRow.svelte';
	import { researchProgress } from '$lib/data/prospectResearch/prospectFinding';
	import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';
	import type { ResearchTopic } from '$lib/data/prospectResearch/researchTopics';

	let { companyNumber, research }: { companyNumber: string; research: { topic: ResearchTopic; kept: ProspectFinding | null }[] } = $props();

	const foundCount = $derived(research.filter(({ kept }) => kept !== null).length);
</script>

<DashboardPanel title="Research" count={researchProgress(foundCount)}>
	<ul class="flex flex-col">
		{#each research as { topic, kept } (topic)}
			<FindingRow {companyNumber} {topic} {kept} />
		{/each}
	</ul>
</DashboardPanel>
