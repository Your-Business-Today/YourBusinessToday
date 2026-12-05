<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import type { CoverAsk } from '$lib/data/coverage/coverAsk';

	let { ask }: { ask: CoverAsk } = $props();
</script>

<form method="POST" action="?/askForCover">
	<input type="hidden" name="territoryId" value={ask.territoryId} />
	<input type="hidden" name="outcode" value={ask.outcode} />
	<Button type="submit" look="secondary">{ask.label}</Button>
</form>
