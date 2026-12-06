<script lang="ts">
	import LineIcon from './LineIcon.svelte';

	let { onOpen }: { onOpen: () => void } = $props();
</script>

<button type="button" aria-label="Open menu" class="inline-flex items-center gap-1 opacity-80 transition hover:opacity-100" onclick={onOpen}>
	<LineIcon kind="menu" class="h-6 w-6" />
</button>
