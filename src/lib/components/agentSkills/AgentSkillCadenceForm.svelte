<script lang="ts">
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import { agentSkillCadenceLabels, agentSkillCadenceOrder, type AgentSkillCadence } from '$lib/data/agentSkills/agentSkillCadence';

	let { skillKey, cadence }: { skillKey: string; cadence: AgentSkillCadence } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/setCadence" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name="key" value={skillKey} />
	<label class="sr-only" for={`cadence-${skillKey}`}>How often</label>
	<select id={`cadence-${skillKey}`} name="cadence" value={cadence} class={fieldClasses}>
		{#each agentSkillCadenceOrder as choice (choice)}
			<option value={choice}>{agentSkillCadenceLabels[choice]}</option>
		{/each}
	</select>
	<button type="submit" disabled={tracker.isSaving} class={panelButtonClasses}>Save</button>
	{#if tracker.errorMessage}
		<p class="w-full text-xs text-caution" role="alert">{tracker.errorMessage}</p>
	{/if}
</form>
