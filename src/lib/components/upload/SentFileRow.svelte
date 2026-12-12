<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { describeByteCount } from '$lib/data/taskAttachmentRules';
	import { sentFileStatuses, type SentFile } from './sentFile';

	let {
		sentFile,
		onCancel,
		onDelete
	}: { sentFile: SentFile; onCancel: () => void; onDelete: () => void } = $props();

	const wholePercent = 100;

	const statusLabels = {
		[sentFileStatuses.waiting]: 'Waiting…',
		[sentFileStatuses.sending]: 'Sending…',
		[sentFileStatuses.onTheTask]: 'On the task',
		[sentFileStatuses.removing]: 'Deleting…',
		[sentFileStatuses.failed]: 'Not sent'
	};

	const statusClasses = {
		[sentFileStatuses.waiting]: 'text-ink-subtle',
		[sentFileStatuses.sending]: 'text-ink-subtle',
		[sentFileStatuses.onTheTask]: 'text-positive',
		[sentFileStatuses.removing]: 'text-ink-subtle',
		[sentFileStatuses.failed]: 'text-caution'
	};

	const isOnItsWay = $derived(
		sentFile.status === sentFileStatuses.waiting || sentFile.status === sentFileStatuses.sending
	);
	const isOnTheTask = $derived(sentFile.status === sentFileStatuses.onTheTask);
	const hasFailed = $derived(sentFile.status === sentFileStatuses.failed);
	const sentPercent = $derived(Math.round(sentFile.sentFraction * wholePercent));
	const statusLabel = $derived(
		sentFile.status === sentFileStatuses.sending ? `Sending… ${sentPercent}%` : statusLabels[sentFile.status]
	);
	const quietButtonClasses =
		'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-ink-faint transition ' +
		'hover:text-negative focus-visible:ring-2 focus-visible:ring-ink';
</script>

<li class="flex flex-col gap-2 rounded-md border border-line px-4 py-3">
	<div class="flex items-start gap-3">
		<div class="flex min-w-0 flex-1 flex-col gap-0.5">
			<span class="font-display text-ink [overflow-wrap:anywhere]">{sentFile.name}</span>
			<span class="text-xs text-ink-subtle">
				{describeByteCount(sentFile.byteCount)} ·
				<span class={statusClasses[sentFile.status]}>{statusLabel}</span>
			</span>
		</div>
		{#if isOnItsWay || hasFailed}
			<button
				type="button"
				onclick={onCancel}
				aria-label={isOnItsWay ? `Cancel “${sentFile.name}”` : `Clear “${sentFile.name}”`}
				title={isOnItsWay ? 'Cancel' : 'Clear'}
				class={quietButtonClasses}
			>
				<LineIcon kind="close" class="h-4 w-4" />
			</button>
		{/if}
		{#if isOnTheTask}
			<button
				type="button"
				onclick={onDelete}
				aria-label={`Delete “${sentFile.name}” from the task`}
				class="shrink-0 rounded border border-line px-3 py-1 font-display text-xs text-ink-muted transition
					hover:border-negative hover:text-negative focus-visible:ring-2 focus-visible:ring-ink"
			>
				Delete
			</button>
		{/if}
	</div>
	{#if isOnItsWay}
		<div
			role="progressbar"
			aria-label={`Sending “${sentFile.name}”`}
			aria-valuemin={0}
			aria-valuemax={wholePercent}
			aria-valuenow={sentPercent}
			class="h-1.5 w-full overflow-hidden rounded-full bg-line"
		>
			<div class="h-full bg-action transition-[width]" style:width={`${sentPercent}%`}></div>
		</div>
	{/if}
	{#if sentFile.problem !== null}
		<p class="text-sm text-caution">{sentFile.problem}</p>
	{/if}
</li>
