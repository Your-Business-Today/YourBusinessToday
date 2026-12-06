<script lang="ts">
	import { fade } from 'svelte/transition';
	import { backdropFade } from '$lib/client/motion';
	import StatusIcon from '$lib/components/site/StatusIcon.svelte';

	let { message }: { message: string | undefined } = $props();
</script>

{#if message !== undefined && message !== ''}
	<p transition:fade={backdropFade} role="status" class="flex items-start gap-3 rounded border border-positive bg-positive-ground px-4 py-3 text-sm font-medium text-positive"><StatusIcon kind="done" class="mt-px h-5 w-5" />{message}</p>
{/if}
