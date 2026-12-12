<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';

	let { supplier, expenseDate }: { supplier: string; expenseDate: string } = $props();

	let isDeleting = $state(false);
	const warning = 'Only for a cost recorded by mistake. The journals it posted go with it, and a record is kept so it can be put back.';
</script>

<DashboardPanel title="Recorded by mistake?" isPadded>
	<div><Button isDestructive onclick={() => (isDeleting = true)}>Delete the cost</Button></div>
</DashboardPanel>

<DangerConfirmModal
	bind:isOpen={isDeleting}
	title={`Delete the cost from ${supplier} dated ${formatBritishDate(expenseDate)}?`}
	description={warning}
	action="?/deleteCost"
	fields={{}}
	submitLabel="Delete it"
	savingLabel="Deleting…"
/>
