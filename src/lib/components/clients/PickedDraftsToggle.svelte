<script lang="ts">
	let { draftCount, isOpen, ontoggle }: { draftCount: number; isOpen: boolean; ontoggle: () => void } = $props();

	const draftWord = $derived(draftCount === 1 ? 'draft' : 'drafts');
</script>

{#if draftCount === 0}
	<span class="text-xs text-chalk-subtle">None</span>
{:else}
	<button type="button" aria-expanded={isOpen} onclick={ontoggle} class="whitespace-nowrap text-sm text-go hover:underline">
		{isOpen ? 'Hide' : 'Show'} {draftCount} {draftWord}
		<span aria-hidden="true">{isOpen ? '▴' : '▾'}</span>
	</button>
{/if}
