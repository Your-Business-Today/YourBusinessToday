<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import type { ApproachSending } from '$lib/data/approaches/approach';

	let { sending, sentToday, perDay, isAdmin }: { sending: ApproachSending; sentToday: number; perDay: number; isAdmin: boolean } = $props();

	const switchState = $derived(sending.isAutomatic ? 'On: the weekday run sends each batch without review.' : 'Off: every batch waits for someone to approve it.');
	const lastMoved = $derived(sending.switchedAt === null ? '' : ` Last moved ${formatUkDateTime(sending.switchedAt)}.`);
</script>

<DashboardPanel title="Sending" isPadded>
	<div class="flex flex-col gap-4 text-sm text-chalk/80">
		<p>{sentToday} of {perDay} sent today. Whatever the cap holds back goes on the next weekday's run.</p>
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
