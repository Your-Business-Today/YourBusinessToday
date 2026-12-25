<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { CallOutStandings, type CallOutStanding } from '$lib/data/phoneLines/callOuts/callOut';
	import { callOutMoveFields, CallOutSteps } from '$lib/data/phoneLines/callOuts/callOutMove';

	let { standing, isTheirs }: { standing: CallOutStanding; isTheirs: boolean } = $props();

	const isOpen = $derived(standing === CallOutStandings.waiting || standing === CallOutStandings.accepted);
	const acceptWords = $derived(standing === CallOutStandings.waiting ? 'Accept this call-out' : 'Take over this call-out');
</script>

{#if isOpen}
	<form method="POST" action="?/move" class="flex flex-col gap-4">
		{#if isTheirs}
			<label class="flex items-start gap-2 text-sm text-ink-muted">
				<input type="checkbox" name={callOutMoveFields.hasComplaint} />
				<span>The caller has a complaint, so don't ask them for a review</span>
			</label>
			<Button type="submit" name={callOutMoveFields.step} value={CallOutSteps.finish} look="primary" size="large">The job is finished</Button>
		{:else}
			<Button type="submit" name={callOutMoveFields.step} value={CallOutSteps.accept} look="primary" size="large">{acceptWords}</Button>
		{/if}
		<Button type="submit" name={callOutMoveFields.step} value={CallOutSteps.cancel} size="large">The caller has cancelled</Button>
	</form>
{/if}
