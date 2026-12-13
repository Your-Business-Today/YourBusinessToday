<script lang="ts">
	import { attachmentNameOf, keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';

	let { messages, attachments }: { messages: Record<string, string>[]; attachments: Record<string, string>[] } = $props();
</script>

<div class="flex flex-col gap-4 px-6 py-4">
	{#each messages as message (message.MessageId)}
		<div class="flex flex-col gap-1 border-b border-line pb-3">
			<p class="text-sm font-semibold text-ink">{message.AuthorName || message.AuthorEmail} · {keptDateOf(message.PostedAt ?? '')}</p>
			<p class="text-sm whitespace-pre-line text-ink">{message.Body}</p>
		</div>
	{/each}
	{#if messages.length === 0}
		<p class="text-sm text-ink-subtle">No messages were kept on this request.</p>
	{/if}
	{#if attachments.length > 0}
		<h3 class="text-sm font-semibold text-ink-subtle">Attachments</h3>
		<ul class="flex flex-col gap-1 text-sm text-ink">
			{#each attachments as attachment (attachment.RequestAttachmentId)}
				<li>{attachmentNameOf(attachment)}{attachment.Caption ? ` — ${attachment.Caption}` : ''}</li>
			{/each}
		</ul>
	{/if}
</div>
