<script lang="ts">
	import type { ChaserDraft } from '$lib/data/books/chasers/chaserDraft';
	import ChaserCard from './ChaserCard.svelte';

	let { chasers, customerNameOf = () => '' }: { chasers: ChaserDraft[]; customerNameOf?: (chaser: ChaserDraft) => string } = $props();

	const hasChasers = $derived(chasers.length > 0);
</script>

<div class="px-6">
	{#if hasChasers}
		{#each chasers as chaser (chaser.id)}
			<ChaserCard {chaser} customerName={customerNameOf(chaser)} />
		{/each}
	{:else}
		<p class="py-4 text-sm text-ink-subtle">No chaser is waiting to send. Ask your Claude to draft one, or write one here.</p>
	{/if}
</div>
