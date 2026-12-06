<script lang="ts">
	import { describeDeed, type DiscussionMessage } from '$lib/data/approachDiscussion/discussionMessage';
	import { formatBritishDateTime } from '$lib/data/britishDate';

	let { message }: { message: DiscussionMessage } = $props();

	const replaced = $derived(message.replaced);
</script>

<li class="flex flex-col gap-1">
	<p class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-ink-subtle">
		<span class="font-display text-ink-muted">{message.authorName}</span>
		{#if message.isFromClaude}
			<span title="Written by their Claude through the connector" class="font-display text-caution">✦ via Claude</span>
		{/if}
		<span>{describeDeed(message)} · {formatBritishDateTime(message.createdAt)}</span>
	</p>
	<p class="text-sm whitespace-pre-line text-ink-muted">{message.body}</p>
	{#if replaced !== null}
		<details class="text-xs text-ink-subtle">
			<summary class="cursor-pointer text-ink-subtle hover:text-ink">The wording it replaced</summary>
			<p class="mt-2 font-display font-semibold text-ink-muted">{replaced.subject}</p>
			<p class="mt-1 whitespace-pre-line">{replaced.body}</p>
		</details>
	{/if}
</li>
