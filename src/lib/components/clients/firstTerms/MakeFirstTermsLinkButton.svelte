<script lang="ts">
	import QuietActionButton from '$lib/components/site/QuietActionButton.svelte';

	let { action }: { action: string } = $props();
</script>

<QuietActionButton {action} savingLabel="Making the link…" doneNotice="First terms link made">Make the first terms link</QuietActionButton>
