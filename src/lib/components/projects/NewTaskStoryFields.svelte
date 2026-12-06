<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { bugFixTitlePrefix } from '$lib/data/userStoryRule';

	let { isStoryRequired }: { isStoryRequired: boolean } = $props();

	const storyParts = [
		{ name: 'storyRole', label: 'As a…', placeholder: 'site manager at a construction company' },
		{ name: 'storyWant', label: 'I want…', placeholder: 'to record the day from my phone' },
		{ name: 'storyBenefit', label: 'So that…', placeholder: 'the weekly report writes itself' }
	];
</script>

<fieldset class="flex flex-col gap-3 rounded-md border border-caution p-4">
	<legend class="px-2 font-display text-sm text-caution">
		<span aria-hidden="true">◆</span> User story
	</legend>
	<div class="grid gap-4 sm:grid-cols-3">
		{#each storyParts as storyPart (storyPart.name)}
			<label class="flex flex-col gap-1">
				<span class="font-display text-xs text-ink-subtle">
					{storyPart.label}
				</span>
				<input
					name={storyPart.name}
					required={isStoryRequired}
					placeholder={storyPart.placeholder}
					class={fieldClasses}
				/>
			</label>
		{/each}
	</div>
	<p class="text-xs text-ink-subtle">
		{#if isStoryRequired}
			Every task is a user story unless it is a bug — title a bug “{bugFixTitlePrefix} what is
			wrong” and the story can be left out.
		{:else}
			Not needed for a bug fix or a support question — fill it in if there is a story behind it.
		{/if}
	</p>
</fieldset>
