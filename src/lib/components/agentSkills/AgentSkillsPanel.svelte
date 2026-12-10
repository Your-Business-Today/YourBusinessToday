<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import AgentSkillRow from './AgentSkillRow.svelte';
	import type { AgentSkillOnProject } from '$lib/data/agentSkills/agentSkillOnProject';

	let { skills }: { skills: AgentSkillOnProject[] } = $props();
</script>

<DashboardPanel title="Agent skills" count={skills.length}>
	<ul class="divide-y divide-line">
		{#each skills as skill (skill.key)}
			<AgentSkillRow {skill} />
		{/each}
	</ul>
</DashboardPanel>
