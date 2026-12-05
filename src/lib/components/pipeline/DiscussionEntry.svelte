<script lang="ts">
	import { describeDeed, type DiscussionMessage } from '$lib/data/approachDiscussion/discussionMessage';
	import { formatBritishDateTime } from '$lib/data/britishDate';

	let { message }: { message: DiscussionMessage } = $props();

	const replaced = $derived(message.replaced);
</script>

<li class="flex flex-col gap-1">
	<p class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-chalk/50">
		<span class="font-display text-chalk/80">{message.authorName}</span>
		{#if message.isFromClaude}
			<span title="Written by their Claude through the connector" class="font-display text-caution">✦ via Claude</span>
		{/if}
		<span>{describeDeed(message)} · {formatBritishDateTime(message.createdAt)}</span>
	</p>
	<p class="text-sm whitespace-pre-line text-chalk/80">{message.body}</p>
	{#if replaced !== null}
		<details class="text-xs text-chalk/60">
			<summary class="cursor-pointer text-chalk-subtle hover:text-chalk">The wording it replaced</summary>
			<p class="mt-2 font-display font-semibold text-chalk/70">{replaced.subject}</p>
			<p class="mt-1 whitespace-pre-line">{replaced.body}</p>
		</details>
	{/if}
</li>
