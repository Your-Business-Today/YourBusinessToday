<script lang="ts">
	import LineIcon from './LineIcon.svelte';

	let { isOpen }: { isOpen: boolean } = $props();
</script>

<LineIcon kind="chevronRight" class={['h-3.5 w-3.5 transition-transform', isOpen && 'rotate-90'].filter(Boolean).join(' ')} />
