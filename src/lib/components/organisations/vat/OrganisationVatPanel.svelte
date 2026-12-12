<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import OrganisationVatForm from './OrganisationVatForm.svelte';
	import { vatRateWords } from '$lib/data/vat/vatRates';
	import type { VatSetup } from '$lib/data/vat/vatSetup';

	let { setup, organisationName, canManage }: { setup: VatSetup; organisationName: string; canManage: boolean } = $props();

	let isFormOpen = $state(false);

	const registration = $derived(setup.isVatRegistered ? 'Registered for VAT' : 'Not registered: invoices carry no VAT');
</script>

<DashboardPanel title="VAT" isPadded>
	{#snippet actions()}
		{#if canManage}
			<Button onclick={() => (isFormOpen = true)}>Set up VAT</Button>
		{/if}
	{/snippet}
	<dl class="grid grid-cols-1 gap-x-8 gap-y-1 text-sm sm:grid-cols-[12rem_1fr] sm:gap-y-4">
		<dt class="font-medium text-ink-subtle">VAT registration</dt>
		<dd class="pb-3 text-ink sm:pb-0">{registration}</dd>
		{#if setup.isVatRegistered}
			<dt class="font-medium text-ink-subtle">VAT number</dt>
			<dd class="pb-3 text-ink sm:pb-0">{setup.vatNumber || 'Not set'}</dd>
			<dt class="font-medium text-ink-subtle">Lines start at</dt>
			<dd class="pb-3 text-ink sm:pb-0">{vatRateWords[setup.defaultVatRate]}</dd>
		{/if}
	</dl>
</DashboardPanel>

<Modal title={`VAT for ${organisationName}`} maxWidthClass="max-w-lg" bind:isOpen={isFormOpen}>
	<OrganisationVatForm {setup} onSaved={() => (isFormOpen = false)} />
</Modal>
