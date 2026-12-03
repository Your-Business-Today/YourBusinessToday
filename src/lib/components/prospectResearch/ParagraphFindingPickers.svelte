<script lang="ts">
	import ParagraphFindingSelect from './ParagraphFindingSelect.svelte';
	import { paragraphsOf } from '$lib/data/approaches/paragraphFindings';

	let { body }: { body: string } = $props();

	const paragraphs = $derived(paragraphsOf(body));
</script>

{#if paragraphs.length > 0}
	<fieldset class="flex flex-col gap-2">
		<legend class="font-display text-sm font-medium text-chalk">Which finding each paragraph uses</legend>
		{#each paragraphs as paragraph, index (index)}
			<ParagraphFindingSelect {paragraph} />
		{/each}
	</fieldset>
{/if}
