<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import LineIcon from './LineIcon.svelte';
	import StatusIcon from './StatusIcon.svelte';
	import { noticeArrive, noticeLeave } from '$lib/client/motion';
	import type { Notice } from '$lib/client/notices.svelte';

	let { notice, onDismiss }: { notice: Notice; onDismiss: () => void } = $props();

	const iconTones = { done: 'text-positive', information: 'text-information' };

	function undo() {
		notice.onUndo?.();
		onDismiss();
	}
</script>

<div in:fly={noticeArrive} out:fade={noticeLeave} class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-md border border-line-strong bg-surface px-4 py-3 text-sm text-ink">
	<StatusIcon kind={notice.tone} class={`mt-px h-5 w-5 ${iconTones[notice.tone]}`} />
	<p class="min-w-0 flex-1">{notice.message}</p>
	{#if notice.onUndo !== undefined}
		<button type="button" onclick={undo} class="font-semibold text-action hover:underline">Undo</button>
	{/if}
	<button type="button" onclick={onDismiss} aria-label="Dismiss" class="inline-flex items-center gap-1 text-ink-subtle hover:text-ink">
		<LineIcon kind="close" class="h-4 w-4" />
	</button>
</div>
