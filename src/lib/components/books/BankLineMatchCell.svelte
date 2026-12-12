<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import type { BankLineRow } from '$lib/data/books/page/bankLineRows';
	import BankLineDeleteModal from './BankLineDeleteModal.svelte';
	import BankLineMatchModal from './BankLineMatchModal.svelte';
	import BooksPressButton from './BooksPressButton.svelte';

	let { line, choices }: { line: BankLineRow; choices: BankMatchChoices } = $props();

	let isMatching = $state(false);
	let isTakingOut = $state(false);
</script>

{#if line.isMatched}
	<BooksPressButton action="?/unmatchBankLine" fields={{ bankLineId: line.id }} look="ghost" savingLabel="Unmatching…">Unmatch</BooksPressButton>
{:else}
	<div class="flex flex-wrap gap-2">
		<Button onclick={() => (isMatching = true)}>Match</Button>
		<Button look="ghost" onclick={() => (isTakingOut = true)}>Take out</Button>
	</div>
	<BankLineMatchModal {line} {choices} bind:isOpen={isMatching} />
	<BankLineDeleteModal {line} bind:isOpen={isTakingOut} />
{/if}
