<script lang="ts">
	import Modal from '$lib/components/site/Modal.svelte';
	import type { BankLineRow } from '$lib/data/books/page/bankLineRows';
	import BooksPressButton from './BooksPressButton.svelte';

	let { line, isOpen = $bindable() }: { line: BankLineRow; isOpen: boolean } = $props();
</script>

<Modal title={`Take out the line from ${line.counterparty}`} bind:isOpen>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-ink">Only for a line that should not be there, such as a statement brought in twice or the wrong account. Nothing posted changes.</p>
		<BooksPressButton action="?/deleteBankLine" fields={{ bankLineId: line.id }} look="primary" savingLabel="Taking out…">Take the line out</BooksPressButton>
	</div>
</Modal>
