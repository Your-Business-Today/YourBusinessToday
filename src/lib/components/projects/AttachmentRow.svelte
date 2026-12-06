<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import AttachmentPreviewModal from './AttachmentPreviewModal.svelte';
	import AttachmentThumbnail from './AttachmentThumbnail.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import { attachmentHref } from './attachmentLinks';
	import { describeByteCount, previewKindFor } from '$lib/data/taskAttachmentRules';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { TaskAttachment } from '$lib/server/projects/attachmentRecord';

	let {
		attachment,
		projectId,
		taskId
	}: {
		attachment: TaskAttachment & { uploaderName: string };
		projectId: string;
		taskId: string;
	} = $props();

	let isPreviewOpen = $state(false);
	let isRemoveModalOpen = $state(false);

	const canPreview = $derived(previewKindFor(attachment.mimeType) !== null);
	const filenameClasses = 'truncate text-left font-display text-ink transition hover:text-action';
</script>

<li class="flex items-center gap-3 px-4 py-2.5">
	<AttachmentThumbnail {attachment} {projectId} {taskId} />
	<div class="flex min-w-0 flex-1 flex-col gap-0.5">
		{#if canPreview}
			<button type="button" onclick={() => (isPreviewOpen = true)} class={filenameClasses}>
				{attachment.filename}
			</button>
		{:else}
			<a
				href={attachmentHref(projectId, taskId, attachment.id, 'open')}
				target="_blank"
				rel="noreferrer"
				class={filenameClasses}
			>
				{attachment.filename}
			</a>
		{/if}
		<p class="text-xs text-ink-subtle">
			{describeByteCount(attachment.byteCount)}
			· <span class="text-ink-muted">{attachment.uploaderName}</span>
			· {formatBritishDate(attachment.createdAt)}
		</p>
	</div>
	<div class="flex shrink-0 items-center gap-2">
		<a
			href={attachmentHref(projectId, taskId, attachment.id, 'download')}
			download
			class="rounded border border-line px-3 py-1 font-display text-xs text-ink-subtle
				transition hover:border-line-strong hover:text-ink"
		>
			Download
		</a>
		<button
			type="button"
			onclick={() => (isRemoveModalOpen = true)}
			aria-label={`Remove “${attachment.filename}”`}
			class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
	</div>
</li>

{#if canPreview}
	<AttachmentPreviewModal {attachment} {projectId} {taskId} bind:isOpen={isPreviewOpen} />
{/if}

<DangerConfirmModal
	title="Remove attachment"
	description={`This permanently deletes “${attachment.filename}” from the task. This cannot be undone.`}
	action="?/deleteAttachment"
	fields={{ attachmentId: attachment.id }}
	submitLabel="Remove file"
	bind:isOpen={isRemoveModalOpen}
/>
