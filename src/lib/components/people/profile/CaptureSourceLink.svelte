<script lang="ts">
	let { captureId, captureNames }: { captureId: string; captureNames: Map<string, string> } = $props();

	const name = $derived(captureNames.get(captureId) ?? 'screenshot');
</script>

<a href={`/captures/${captureId}`} target="_blank" rel="noopener" class="text-xs text-ink-faint hover:text-negative">from {name}</a>
