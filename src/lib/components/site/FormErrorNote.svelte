<script lang="ts">
	import StatusIcon from './StatusIcon.svelte';
	import { focusWhen } from '$lib/client/focusWhen';

	let { message }: { message: string | null } = $props();
</script>

{#if message !== null}
	<div
		role="alert"
		tabindex="-1"
		use:focusWhen={true}
		class="flex items-start gap-3 rounded border border-negative bg-negative-ground px-4 py-3 text-sm text-negative outline-none"
	>
		<StatusIcon kind="error" class="mt-px h-5 w-5" />
		<p class="min-w-0 flex-1 font-medium">{message}</p>
	</div>
{/if}
