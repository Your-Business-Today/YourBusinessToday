<script lang="ts">
	import WorkingSpinner from './WorkingSpinner.svelte';

	let { isWorking, label = 'Saving…' }: { isWorking: boolean; label?: string } = $props();
</script>

{#if isWorking}
	<p role="status" class="flex items-center gap-2 text-sm text-ink-muted">
		<WorkingSpinner />
		{label}
	</p>
{/if}
