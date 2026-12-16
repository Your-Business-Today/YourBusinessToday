<script lang="ts">
	import FormAnswerTableView from './FormAnswerTableView.svelte';
	import FormFileList from './FormFileList.svelte';
	import type { FormAnswerLine } from '$lib/legacyArchives/jbb/forms/formAnswers';

	let { lines }: { lines: FormAnswerLine[] } = $props();
</script>

<dl class="divide-y divide-line">
	{#each lines as line (line.key)}
		{#if line.isHeading}
			<dt class="pt-4 pb-1 font-display font-semibold">{line.label}</dt>
		{:else}
			<div class="py-2">
				<dt class="text-sm text-ink-subtle">{line.label}</dt>
				<dd class="whitespace-pre-line">
					{#if line.isWithheld}<span class="italic text-ink-subtle">Withheld, as the portal withheld it</span>{:else}{line.text}{/if}
					{#if line.table !== null && line.hasRows}<FormAnswerTableView label={line.label} table={line.table} />{/if}
					{#if line.hasFiles}<FormFileList files={line.files} />{/if}
				</dd>
			</div>
		{/if}
	{/each}
</dl>
