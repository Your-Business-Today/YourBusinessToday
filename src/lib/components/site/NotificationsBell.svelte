<script lang="ts">
	import LineIcon from './LineIcon.svelte';

	let { unreadCount }: { unreadCount: number } = $props();
</script>

<a
	href="/notifications"
	aria-label={`Notifications, ${unreadCount} unread`}
	class="relative opacity-80 transition hover:opacity-100"
>
	<LineIcon kind="bell" class="h-5 w-5" />
	{#if unreadCount > 0}
		<span
			class="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full
				bg-mark px-1 font-display text-[10px] font-semibold text-action-ink"
		>
			{unreadCount}
		</span>
	{/if}
</a>
