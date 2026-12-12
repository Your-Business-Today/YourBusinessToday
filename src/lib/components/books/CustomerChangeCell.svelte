<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { CustomerRow } from '$lib/data/books/page/customerRows';
	import ChangeCustomerModal from './ChangeCustomerModal.svelte';

	let { customer }: { customer: CustomerRow } = $props();

	let isChanging = $state(false);
</script>

<Button look="ghost" onclick={() => (isChanging = true)}>Change</Button>
<ChangeCustomerModal {customer} bind:isOpen={isChanging} />
