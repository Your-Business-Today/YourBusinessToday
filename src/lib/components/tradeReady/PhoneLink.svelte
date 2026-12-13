<script lang="ts">
	let { number, label = number, isLarge = false }: { number: string; label?: string; isLarge?: boolean } = $props();

	const spaces = / /g;
	const address = $derived(`tel:${number.replace(spaces, '')}`);
</script>

<a href={address} class={`inline-flex min-h-11 items-center font-medium text-action underline underline-offset-4 ${isLarge ? 'font-mono text-2xl' : ''}`}>{label}</a>
