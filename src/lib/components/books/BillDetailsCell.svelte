<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
	import BillDetailsModal from './BillDetailsModal.svelte';

	let { bill }: { bill: SupplierBill } = $props();

	let isOpen = $state(false);
</script>

<Button onclick={() => (isOpen = true)}>Bill details</Button>
<BillDetailsModal bind:isOpen {bill} />
