<script lang="ts">
	import { enhance } from '$app/forms';
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	let { sending, readyCount, isAdmin }: { sending: SendingStanding; readyCount: number; isAdmin: boolean } = $props();

	const tracker = new FormTracker();
</script>

{#if readyCount > 0}
	<form method="POST" action="?/sendAll" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3 px-6 py-4">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} savingLabel="Sending…">Send all {readyCount}</Button>
		<span class="text-xs text-chalk-subtle">Sends every email ready, up to {sending.perDay} a day; the rest stay ready for tomorrow.</span>
	</form>
{/if}
<AutomaticSendingPanel {sending} {isAdmin} />
