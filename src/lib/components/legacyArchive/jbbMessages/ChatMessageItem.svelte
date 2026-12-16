<script lang="ts">
	import { keptMomentOf } from '$lib/legacyArchives/jbb/todos/todoDetail';
	import type { ArchivedChatMessage } from '$lib/legacyArchives/jbb/messages/archivedChatMessages';

	let { message }: { message: ArchivedChatMessage } = $props();
</script>

<li class="flex flex-col gap-1 px-6 py-3 text-sm">
	<p><span class="font-semibold text-ink">{message.sender}</span> <span class="text-ink-subtle">· {keptMomentOf(message.sentAt)}</span></p>
	{#if message.repliesTo !== null}
		<p class="border-l-2 border-line-strong pl-2 text-ink-subtle">Replying to {message.repliesTo}</p>
	{/if}
	{#if message.body !== ''}<p class="whitespace-pre-line text-ink">{message.body}</p>{/if}
	{#if message.image !== null}
		{@const { image } = message}
		{#if image.href !== null}
			<a href={image.href} class="text-ink underline underline-offset-2 hover:text-negative">Picture: {image.fileName}</a>
		{:else}
			<p class="text-ink-subtle">Picture: {image.fileName} (no copy kept)</p>
		{/if}
	{/if}
	{#if message.reactions !== ''}<p class="text-ink-subtle">{message.reactions}</p>{/if}
</li>
