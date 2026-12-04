<script lang="ts">
	import AddAnythingBox from '$lib/components/addAnything/AddAnythingBox.svelte';
	import { contextFileHref } from '$lib/data/prospectContext/contextItem';
	import { contextKinds } from '$lib/data/prospectContext/contextRules';
	import { firmContextActions } from '$lib/data/prospectContext/firmContextActions';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { ContextItem } from '$lib/data/prospectContext/contextItem';

	let { companyNumber, context, hasBox }: { companyNumber: string; context: ContextItem[]; hasBox: boolean } = $props();

	const actions = $derived(firmContextActions(companyNumber));
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">Added</h3>
	<ul class="flex flex-col gap-2 text-sm">
		{#each context as item (item.id)}
			<li class="flex flex-wrap gap-x-2 text-chalk/70">
				<span class="text-chalk/40">{formatBritishDate(item.addedAt)}</span>
				{#if item.kind === contextKinds.link}
					<a href={item.body} target="_blank" rel="noopener noreferrer nofollow" class="break-all text-go hover:underline">{item.body}</a>
				{:else if item.kind === contextKinds.file}
					<a href={contextFileHref(item)} target="_blank" rel="noopener" class="text-go hover:underline">{item.body}</a>
				{:else}
					<span class="whitespace-pre-line text-chalk">{item.body}</span>
				{/if}
				{#if item.readAt === null}
					<span class="text-xs text-caution">not read yet</span>
				{/if}
			</li>
		{/each}
	</ul>
	{#if hasBox}
		<AddAnythingBox {actions} />
	{/if}
</div>
