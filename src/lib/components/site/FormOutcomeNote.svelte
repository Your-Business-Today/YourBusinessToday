<script lang="ts">
	import { page } from '$app/state';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import FormErrorNote from './FormErrorNote.svelte';
	import { isRefusalStatus } from '$lib/client/formOutcome';

	let { message }: { message: string | null | undefined } = $props();

	const isRefused = $derived(isRefusalStatus(page.status));
</script>

{#if isRefused}
	<FormErrorNote message={message ?? null} />
{:else}
	<FlashMessage message={message ?? undefined} />
{/if}
