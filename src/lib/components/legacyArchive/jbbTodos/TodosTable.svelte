<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedTodo } from '$lib/legacyArchives/jbb/todos/archivedTodos';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { todos, emptyMessage, isShowingScope = false }: { todos: ArchivedTodo[]; emptyMessage: string; isShowingScope?: boolean } = $props();

	const scopeColumn: RecordsColumn<ArchivedTodo> = { key: 'project', label: 'Project', isWideOnly: true };
	const columns: RecordsColumn<ArchivedTodo>[] = $derived([
		{ key: 'reference', label: 'Ref' },
		{ key: 'title', label: 'To-do' },
		...(isShowingScope ? [scopeColumn] : []),
		{ key: 'assignee', label: 'Assigned to', isWideOnly: true },
		{ key: 'due', label: 'Due' },
		{ key: 'status', label: 'Status' }
	]);
</script>

<RecordsTable label="To-dos" {columns} rows={todos} keyOf={(todo) => todo.todoId} hrefOf={(todo) => todo.href} {emptyMessage}>
	{#snippet cells(todo)}
		<RecordsCell kind="link" label="Ref"><a href={todo.href} class="font-mono hover:text-negative">{todo.reference}</a></RecordsCell>
		<RecordsCell label="To-do"><span class={todo.isClosed ? 'text-ink-subtle line-through' : ''}>{todo.title}</span></RecordsCell>
		{#if isShowingScope}<RecordsCell label="Project" isWideOnly>{todo.scope}</RecordsCell>{/if}
		<RecordsCell label="Assigned to" isWideOnly>{keptTextOf(todo.assignee)}</RecordsCell>
		<RecordsCell label="Due"><span class={todo.isOverdue ? 'text-warning' : ''}>{keptDateOf(todo.dueAt)}</span></RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge {...todo.state} /></RecordsCell>
	{/snippet}
</RecordsTable>
