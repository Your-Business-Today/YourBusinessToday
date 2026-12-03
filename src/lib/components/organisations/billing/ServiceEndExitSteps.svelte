<script lang="ts">
	import type { ExitStep } from '$lib/data/serviceEnding/exitSteps';
	import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
	import ServiceEndExitStepRow from './ServiceEndExitStepRow.svelte';
	import { exitStepRows } from './exitStepRows';

	let { confirmation, steps }: { confirmation: ServiceEndConfirmation; steps: ExitStep[] } = $props();

	const rows = $derived(exitStepRows(confirmation, steps));
</script>

<section class="flex flex-col gap-2">
	<p class="text-sm text-chalk-muted">What follows. Nothing is deleted from here: record the deletion once it is done.</p>
	<ul class="flex flex-col gap-3">
		{#each rows as row (row.kind)}
			<ServiceEndExitStepRow confirmationId={confirmation.id} {row} />
		{/each}
	</ul>
</section>
