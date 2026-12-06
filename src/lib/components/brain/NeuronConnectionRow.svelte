<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { connectionDirectionWords, type NeuronConnection } from './neuronConnections';

	let { connection, onOpen }: { connection: NeuronConnection; onOpen: (slug: string) => void } = $props();
</script>

<button type="button" onclick={() => onOpen(connection.slug)} class="group flex w-full min-w-0 items-center justify-between gap-3 py-2.5 text-left">
	<span class="flex min-w-0 flex-col">
		<span class="truncate font-display text-sm text-ink transition group-hover:text-action">{connection.title}</span>
		<span class="text-xs text-ink-subtle">{connectionDirectionWords[connection.direction]} · {connection.kindLabel}</span>
	</span>
	<span aria-hidden="true" class="text-ink-faint transition group-hover:text-action"><LineIcon kind="arrowRight" class="h-4 w-4 shrink-0" /></span>
</button>
