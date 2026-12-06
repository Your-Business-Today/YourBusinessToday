<script lang="ts">
	import ImageThumbnail from './ImageThumbnail.svelte';
	import { attachmentHref } from './attachmentLinks';
	import { fileExtensionLabel, previewKindFor } from '$lib/data/taskAttachmentRules';
	import type { TaskAttachment } from '$lib/server/projects/attachmentRecord';

	let {
		attachment,
		projectId,
		taskId
	}: { attachment: TaskAttachment; projectId: string; taskId: string } = $props();

	const isImage = $derived(previewKindFor(attachment.mimeType) === 'image');
</script>

{#if isImage}
	<ImageThumbnail
		src={attachmentHref(projectId, taskId, attachment.id, 'open')}
		alt=""
		sizeClasses="h-10 w-10"
	/>
{:else}
	<span
		class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line
			bg-page font-display text-xs text-ink-subtle"
	>
		{fileExtensionLabel(attachment.filename)}
	</span>
{/if}
