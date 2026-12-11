<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { CashflowItemRow } from '$lib/data/books/page/cashflowRows';
	import CashflowItemModal from './CashflowItemModal.svelte';

	let { item }: { item: CashflowItemRow } = $props();

	let isChanging = $state(false);
</script>

<Button onclick={() => (isChanging = true)}>Change</Button>
<CashflowItemModal {item} bind:isOpen={isChanging} />
