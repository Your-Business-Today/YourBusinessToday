<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StaffContactFields from './StaffContactFields.svelte';
	import StaffDetailsFields from './StaffDetailsFields.svelte';
	import StaffLoginField from './StaffLoginField.svelte';
	import { recordPanelTitle } from './staffWords';
	import type { StaffLogin, StaffMember } from '$lib/data/staff/staffDetails';

	let { member, managers, logins, refusal = '' }: { member: StaffMember; managers: StaffMember[]; logins: StaffLogin[]; refusal?: string } =
		$props();

	const hasNoLogin = $derived(member.accountId === null);
</script>

<DashboardPanel title={recordPanelTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/saveRecord" class="flex flex-col gap-4">
		{#if hasNoLogin}
			<StaffLoginField {logins} />
		{/if}
		<StaffDetailsFields details={member} {managers} />
		<StaffContactFields details={member} />
		<div><Button type="submit" look="primary">Save the record</Button></div>
	</form>
</DashboardPanel>
