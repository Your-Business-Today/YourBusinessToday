<script lang="ts">
	import Button from './Button.svelte';
	import LineIcon from './LineIcon.svelte';

	let { title, onClose }: { title: string; onClose: () => void } = $props();
</script>

<div class="flex items-center justify-between gap-4 border-b border-line pb-4">
	<h2 class="font-display text-2xl font-bold text-ink">{title}</h2>
	<Button look="ghost" isIconOnly label="Close" onclick={onClose}>
		<LineIcon kind="close" class="h-5 w-5 text-ink" />
	</Button>
</div>
