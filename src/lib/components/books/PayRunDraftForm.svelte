<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { runningTotalsOf, type PayRunDraft } from '$lib/data/books/payRuns/payRunDraft';
	import PayeeTickRow from './PayeeTickRow.svelte';

	let { draft }: { draft: PayRunDraft } = $props();

	let ticked = $state<string[]>([]);
	const totals = $derived(runningTotalsOf(draft, ticked));
	const payees = $derived(draft.payees);
	const drawingUp = new FormTracker();
</script>

{#if payees.length === 0}
	<p class="px-6 pb-6 text-sm text-ink-subtle">No approved bill is due by this day that is not already in a run.</p>
{:else}
	<form method="POST" action="?/drawUpPayRun" use:enhance={drawingUp.submit()} class="flex flex-col gap-4 px-6 pb-6">
		<input type="hidden" name="payOn" value={draft.payOn} />
		<ul class="flex flex-col divide-y divide-line">
			{#each payees as due (due.payee)}
				<PayeeTickRow {due} bind:ticked />
			{/each}
		</ul>
		<p class="font-semibold text-ink">In this run {formatPoundsAndPence(totals.paid)} · Left to pay {formatPoundsAndPence(totals.leftToPay)}</p>
		<FormErrorNote message={drawingUp.errorMessage} />
		<div>
			<Button type="submit" look="primary" isSaving={drawingUp.isSaving} isSaved={drawingUp.isSaved} savingLabel="Drawing up…">Draw up the run</Button>
		</div>
	</form>
{/if}
