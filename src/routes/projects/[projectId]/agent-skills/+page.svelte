<script lang="ts">
	import AgentSkillRunsPanel from '$lib/components/agentSkills/AgentSkillRunsPanel.svelte';
	import AgentSkillsPanel from '$lib/components/agentSkills/AgentSkillsPanel.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const { project, skills, runs, skillTitlesByKey } = $derived(data);
</script>

<svelte:head>
	<title>Agent skills — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<AgentSkillsPanel {skills} />
	<AgentSkillRunsPanel {runs} titlesByKey={skillTitlesByKey} />
</div>
