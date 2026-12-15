<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { PayingCompany } from '$lib/data/books/serviceCosts/payingCompany';
	import type { ServiceKey } from '$lib/data/books/serviceCosts/registerServices';
	import ServiceChoiceFields from './ServiceChoiceFields.svelte';

	type ModalProps = { isOpen: boolean; companies: PayingCompany[]; chosenService: ServiceKey | null };
	let { isOpen = $bindable(), companies, chosenService }: ModalProps = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
</script>

<Modal title="Set who should pay" bind:isOpen>
	<form method="POST" action="?/setServicePayer" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-ink-subtle">A bill for the service paid by any other company is then flagged.</p>
		<ServiceChoiceFields {companies} companyLabel="Should pay" {chosenService} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Setting…">Set who should pay</Button>
		</div>
	</form>
</Modal>
