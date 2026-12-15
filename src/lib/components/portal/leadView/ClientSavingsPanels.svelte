<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import GivesBackList from '$lib/components/savings/GivesBackList.svelte';
	import OfficeTasksTable from '$lib/components/savings/OfficeTasksTable.svelte';
	import { clientSavingsWords as words } from './clientSavingsWords';
	import type { SavingsScreen } from '$lib/data/savings/savingsScreen';

	let { screen }: { screen: SavingsScreen } = $props();
</script>

<section id={words.anchor} class="flex flex-col gap-4">
	<p class="text-sm text-ink-subtle">{words.introduction}</p>
	<DashboardPanel title={words.tasksTitle}>
		<OfficeTasksTable tasks={screen.tasks} label={words.tasksTitle} />
	</DashboardPanel>
	<DashboardPanel title={words.givesBackTitle} isPadded>
		<GivesBackList {screen} />
	</DashboardPanel>
</section>
