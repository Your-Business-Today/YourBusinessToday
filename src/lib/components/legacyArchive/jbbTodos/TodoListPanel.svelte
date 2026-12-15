<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import TodosTable from './TodosTable.svelte';
	import type { TodoList } from '$lib/server/legacyArchives/jbb/todos/todoListPages';

	let { list, emptyMessage, isShowingScope = false }: { list: TodoList; emptyMessage: string; isShowingScope?: boolean } = $props();
</script>

<DashboardPanel>
	<div class="px-6 pt-2">
		<TabStrip tabs={list.tabs} selectedKey={list.pane} />
	</div>
	<TodosTable todos={list.todos} {emptyMessage} {isShowingScope} />
</DashboardPanel>
