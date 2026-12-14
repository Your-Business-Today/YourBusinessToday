<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { describeCisRegistration } from '$lib/data/books/cis/describeCisRegistration';
	import { describeCisDeduction } from '$lib/data/books/cis/describeCisTaken';
	import type { BillCis } from '$lib/data/books/cis/billCis';
	import TakeCisForm from './TakeCisForm.svelte';

	let { cis, supplierHref }: { cis: BillCis; supplierHref: string | null } = $props();

	const canTake = $derived(cis.registration !== null && !cis.isPaid);
	const deduction = $derived(cis.deduction);
	const labourTaken = $derived(deduction ? deduction.labour : null);
</script>

<DashboardPanel title="CIS">
	<div class="grid gap-2 px-6 pt-6 text-sm">
		<p>
			{#if supplierHref}<a href={supplierHref} class="font-semibold underline">{cis.supplierName}</a>{:else}{cis.supplierName}{/if}: {describeCisRegistration(cis.registration)}.
		</p>
		{#if cis.deduction}
			<p>{describeCisDeduction(cis.supplierName, cis.amountBeforeVat, cis.deduction)}</p>
		{/if}
	</div>
	{#if canTake}
		<TakeCisForm labour={labourTaken} amountBeforeVat={cis.amountBeforeVat} />
	{:else}
		<p class="px-6 pb-6 pt-2 text-sm text-ink-subtle">
			{cis.isPaid ? 'The bill is paid, so its CIS stands as it was paid.' : 'Keep its CIS status on its supplier page to take CIS off this bill.'}
		</p>
	{/if}
</DashboardPanel>
