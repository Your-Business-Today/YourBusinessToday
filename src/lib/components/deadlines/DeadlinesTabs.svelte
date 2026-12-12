<script lang="ts">
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { deadlinesTabsOf, type DeadlinesTabKey } from './deadlinesTabs';

	let { organisationId, selectedKey }: { organisationId: string; selectedKey: DeadlinesTabKey } = $props();

	const tabs = $derived(deadlinesTabsOf(organisationId));
</script>

<TabStrip {tabs} selectedKey={selectedKey} />
