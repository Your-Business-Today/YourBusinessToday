<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import StaffContactFields from './StaffContactFields.svelte';
	import StaffDetailsFields from './StaffDetailsFields.svelte';
	import StaffLoginField from './StaffLoginField.svelte';
	import { addPersonTitle } from './staffWords';
	import type { StaffLogin, StaffMember } from '$lib/data/staff/staffDetails';
	

	let { managers, logins, refusal = '' }: { managers: StaffMember[]; logins: StaffLogin[]; refusal?: string } = $props();
</script>

<DashboardPanel title={addPersonTitle} isPadded errorMessage={refusal}>
	<form method="POST" action="?/addPerson" class="flex flex-col gap-4">
		<StaffLoginField {logins} />
		<StaffDetailsFields {managers} />
		<StaffContactFields />
		<div><Button type="submit" look="primary">Add to the register</Button></div>
	</form>
</DashboardPanel>
