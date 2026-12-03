<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { SendingStanding } from '$lib/server/approaches/readSendingStanding';

	let { sending: standing, isAdmin }: { sending: SendingStanding; isAdmin: boolean } = $props();

	const { sentToday, perDay, sending } = $derived(standing);
	const switchState = $derived(sending.isAutomatic ? 'On: the weekday run sends every email ready.' : 'Off: every email waits for Send.');
	const lastMoved = $derived(sending.switchedAt === null ? '' : ` Last moved ${formatUkDateTime(sending.switchedAt)}.`);
</script>

<DashboardPanel title="Sending" isPadded>
	<div class="flex flex-col gap-4 text-sm text-chalk/80">
		<p>{sentToday} of {perDay} sent today.</p>
		<p>Automatic sending: {switchState}{lastMoved}</p>
		{#if isAdmin}
			<form method="POST" action="?/switch">
				<input type="hidden" name="automatic" value={sending.isAutomatic ? 'off' : 'on'} />
				<Button type="submit" look={sending.isAutomatic ? 'secondary' : 'primary'}>
					{sending.isAutomatic ? 'Turn automatic sending off' : 'Turn automatic sending on'}
				</Button>
			</form>
		{/if}
	</div>
</DashboardPanel>
