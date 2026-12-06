<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { organisationSubmitClasses } from '$lib/components/organisations/organisationFormStyles';
	import { raiseToTodo, storyRaiseLimits, type RaiseProject } from '$lib/data/news/storyRaiseRules';
	import type { ReadNewsStory } from '$lib/data/news/newsStoryRules';

	let { story, projects, onRaised }: { story: ReadNewsStory; projects: RaiseProject[]; onRaised: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Story raised' });
	const suggestedTitle = $derived(story.headline.slice(0, storyRaiseLimits.longestTitle));
</script>

<form method="POST" action="?/raiseStory" use:enhance={tracker.submit(onRaised)} class="flex flex-col gap-4">
	<input type="hidden" name="storyId" value={story.id} />
	<FormField label="Raise it as" hint="Either way it carries the story’s link.">
		<select name="raiseTo" required>
			<option value={raiseToTodo}>A to-do of my own</option>
			{#each projects as project (project.id)}
				<option value={project.id}>A task on {project.name}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Title">
		<input name="title" required maxlength={storyRaiseLimits.longestTitle} value={suggestedTitle} autocomplete="off" />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={organisationSubmitClasses}>Raise it</SubmitButton>
</form>
