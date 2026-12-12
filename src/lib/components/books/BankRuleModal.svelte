<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import BankRuleFields from './BankRuleFields.svelte';

	let { choices, otherAccounts, isOpen = $bindable() }: { choices: BankMatchChoices; otherAccounts: BillingChoice[]; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Rule set' });
	const close = () => (isOpen = false);
</script>

<Modal title="Set a bank rule" bind:isOpen>
	<form method="POST" action="?/setBankRule" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-ink-subtle">Only for a counterparty whose every line is the same thing, never a customer. It replaces the rule for the same counterparty and direction.</p>
		<BankRuleFields {choices} {otherAccounts} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Setting…">Set the rule</Button>
		</div>
	</form>
</Modal>
