<script lang="ts">
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import type { ApproachesPage } from '$lib/server/approaches/loadApproachesPage';

	let { sending, readyCount, isAdmin }: { sending: ApproachesPage; readyCount: number; isAdmin: boolean } = $props();

	const batch = $derived(sending.openBatch);
</script>

{#if batch !== null && readyCount > 0}
	<form method="POST" action="?/approve" class="flex flex-wrap items-center gap-3 px-6 py-4">
		<input type="hidden" name="batchId" value={batch.id} />
		<Button type="submit" look="primary">Send all {readyCount}</Button>
		<span class="text-xs text-chalk-subtle">Sends every email ready, up to the daily cap; the rest go on the next weekday's run.</span>
	</form>
{/if}
<AutomaticSendingPanel sending={sending.sending} sentToday={sending.sentToday} perDay={sending.perDay} {isAdmin} />
