<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import type { BankLineRow } from '$lib/data/books/page/bankLineRows';
	import BankLineMatchModal from './BankLineMatchModal.svelte';

	let { line, choices }: { line: BankLineRow; choices: BankMatchChoices } = $props();

	let isMatching = $state(false);
</script>

<Button onclick={() => (isMatching = true)}>Match</Button>
<BankLineMatchModal {line} {choices} bind:isOpen={isMatching} />
