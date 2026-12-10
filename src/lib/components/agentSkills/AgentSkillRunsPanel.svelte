<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import AgentSkillRunRow from './AgentSkillRunRow.svelte';
	import type { AgentSkillRun } from '$lib/data/agentSkills/agentSkillOnProject';

	let { runs, titlesByKey }: { runs: AgentSkillRun[]; titlesByKey: Record<string, string> } = $props();
</script>

<DashboardPanel title="Runs" count={runs.length}>
	{#if runs.length === 0}
		<p class="px-6 py-4 text-sm text-ink-subtle">No agent skill has been run on this project yet.</p>
	{:else}
		<ul class="divide-y divide-line">
			{#each runs as run (run.id)}
				<AgentSkillRunRow {run} skillTitle={titlesByKey[run.skillKey] ?? run.skillKey} />
			{/each}
		</ul>
	{/if}
</DashboardPanel>
