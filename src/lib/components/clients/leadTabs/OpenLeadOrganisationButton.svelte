<script lang="ts">
	import QuietActionButton from '$lib/components/site/QuietActionButton.svelte';

	let { action }: { action: string } = $props();
</script>

<QuietActionButton {action} savingLabel="Opening…">Open its organisation</QuietActionButton>
