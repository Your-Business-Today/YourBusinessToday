<script lang="ts">
	import type { PackChoice } from './packChoice';

	let { heading, fieldName, choices }: { heading: string; fieldName: string; choices: PackChoice[] } = $props();
</script>

<fieldset class="flex flex-col gap-2">
	<legend class="font-display text-base text-ink">{heading}</legend>
	{#each choices as choice (choice.slug)}
		<label class="flex items-start gap-2 text-sm text-ink-muted">
			<input type="checkbox" name={fieldName} value={choice.slug} checked={choice.isTicked} />
			<span><span class="text-ink">{choice.title}</span> <span class="text-ink-subtle">— {choice.summary}</span></span>
		</label>
	{/each}
</fieldset>
