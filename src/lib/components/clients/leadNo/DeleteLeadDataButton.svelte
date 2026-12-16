<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';

	let { clientName }: { clientName: string } = $props();

	let isConfirmOpen = $state(false);

	const description = $derived(
		`This deletes everything ${clientName} gave us and we built from it: its organisation, brain, maps, files and pre-onboarding answers. It cannot be undone. The certificate above is kept as the record.`
	);
</script>

<div>
	<button class={dangerButtonClasses} onclick={() => (isConfirmOpen = true)}>Delete</button>
</div>

<DangerConfirmModal
	title="Delete what the lead gave us"
	{description}
	action="?/deleteLeadData"
	fields={{}}
	submitLabel="Delete"
	confirmWord={clientName}
	bind:isOpen={isConfirmOpen}
/>
