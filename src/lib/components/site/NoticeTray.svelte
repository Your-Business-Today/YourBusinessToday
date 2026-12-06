<script lang="ts">
	import Notice from './Notice.svelte';
	import { noticeBoard } from '$lib/client/notices.svelte';
</script>

<div role="status" aria-live="polite" class="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-end gap-2 sm:left-auto print:hidden">
	{#each noticeBoard.notices as notice (notice.key)}
		<Notice {notice} onDismiss={() => noticeBoard.dismiss(notice.key)} />
	{/each}
</div>
