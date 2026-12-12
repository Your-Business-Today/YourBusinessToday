<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { leaveLimits } from '$lib/data/staff/leave/leaveRules';
	import { canStillBeCalledOff, isWaiting, type LeaveRequest } from '$lib/data/staff/leave/leaveRequest';

	let { request, today, isOwn, canDecide }: { request: LeaveRequest; today: string; isOwn: boolean; canDecide: boolean } = $props();

	const canCallOff = $derived(canStillBeCalledOff(request, today));
	const canWithdraw = $derived(isOwn && canCallOff);
	const canCancel = $derived(canDecide && canCallOff && !isOwn);
	const canChoose = $derived(canDecide && isWaiting(request));
</script>

<div class="flex flex-wrap items-center gap-2">
	{#if canChoose}
		<form method="POST" action="?/decideLeave" class="flex flex-wrap items-center gap-2">
			<input type="hidden" name="leaveRequestId" value={request.id} />
			<input name="reason" maxlength={leaveLimits.reason} placeholder="Reason (optional)" aria-label="Reason" />
			<Button type="submit" look="primary" name="decision" value="approved">Approve</Button>
			<Button type="submit" name="decision" value="refused">Refuse</Button>
		</form>
	{/if}
	{#if canWithdraw}
		<form method="POST" action="?/withdrawLeave">
			<input type="hidden" name="leaveRequestId" value={request.id} />
			<Button type="submit">Withdraw</Button>
		</form>
	{:else if canCancel}
		<form method="POST" action="?/cancelLeave">
			<input type="hidden" name="leaveRequestId" value={request.id} />
			<Button type="submit" isDestructive>Cancel</Button>
		</form>
	{/if}
</div>
