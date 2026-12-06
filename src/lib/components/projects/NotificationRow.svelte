<script lang="ts">
	import { enhance } from '$app/forms';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { notificationSentence } from '$lib/data/notificationSentence';
	import { notificationCountLabel } from '$lib/data/notificationCountLabel';
	import type { NotificationGroup } from '$lib/server/notifications/notificationGroup';

	let { group, authorName }: { group: NotificationGroup; authorName: string | null } = $props();

	const tracker = new FormTracker();

	const hasUnread = $derived(group.unreadCount > 0);
	const formattedDate = $derived(formatBritishDateTime(group.createdAt));
	const countLabel = $derived(notificationCountLabel(group.unreadCount, group.notificationCount));

	const sentence = $derived(
		notificationSentence({
			subjectKind: group.subjectKind,
			subjectTitle: group.subjectTitle,
			eventKind: group.eventKind,
			actorName: authorName
		})
	);
	const hasBody = $derived(group.messageBody !== '');
	const hasFilesShared = $derived(group.filesShared !== '');
</script>

<li class="flex items-start gap-4 px-5 py-4" class:opacity-60={!hasUnread}>
	{#if hasUnread}
		<span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-mark" aria-label="Unread"></span>
	{:else}
		<span class="mt-2 h-2 w-2 shrink-0"></span>
	{/if}
	<div class="min-w-0 flex-1">
		<p class="text-sm">
			<span class="font-display text-ink">{sentence.who}</span>
			<span class="text-ink-subtle">{sentence.what}</span>
			<span class="font-display text-ink">{sentence.which}</span>
		</p>
		{#if hasBody}
			<p class="truncate text-sm text-ink-subtle">{group.messageBody}</p>
		{/if}
		{#if hasFilesShared}
			<p class="text-sm text-ink-subtle">{group.filesShared}</p>
		{/if}
		<p class="text-xs text-ink-faint">
			{formattedDate}
			{#if countLabel !== ''}
				<span class:text-positive={hasUnread}> · {countLabel}</span>
			{/if}
		</p>
	</div>
	<form method="POST" action="?/openSubject" use:enhance={tracker.submit()}>
		<input type="hidden" name="notificationId" value={group.id} />
		<SubmitButton
			isSaving={tracker.isSaving} isSaved={tracker.isSaved}
			savingLabel="Opening…"
			class="rounded border border-line px-4 py-1.5 font-display text-xs text-ink-muted
				transition hover:border-action hover:text-action"
		>
			Open {group.subjectKind}
		</SubmitButton>
	</form>
</li>
