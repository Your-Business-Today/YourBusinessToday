<script lang="ts">
	import LineIcon from './LineIcon.svelte';

	let { direction }: { direction: 'up' | 'down' } = $props();

	const arrowKinds = { up: 'arrowUp', down: 'arrowDown' } as const;
</script>

<LineIcon kind={arrowKinds[direction]} class="h-3.5 w-3.5" />
