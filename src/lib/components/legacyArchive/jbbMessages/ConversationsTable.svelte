<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptMomentOf } from '$lib/legacyArchives/jbb/todos/todoDetail';
	import type { ArchivedConversation } from '$lib/legacyArchives/jbb/messages/archivedConversations';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { conversations }: { conversations: ArchivedConversation[] } = $props();

	const columns: RecordsColumn<ArchivedConversation>[] = [
		{ key: 'title', label: 'Conversation' },
		{ key: 'members', label: 'People', isWideOnly: true },
		{ key: 'messages', label: 'Messages', isFigure: true },
		{ key: 'last', label: 'Last message' }
	];
	const emptyMessage = 'No conversations were kept.';
</script>

<RecordsTable label="Conversations" {columns} rows={conversations} keyOf={(conversation) => conversation.conversationId} hrefOf={(conversation) => conversation.href} {emptyMessage}>
	{#snippet cells(conversation)}
		<RecordsCell kind="link" label="Conversation"><a href={conversation.href} class="hover:text-negative">{conversation.title}</a></RecordsCell>
		<RecordsCell label="People" isWideOnly>{conversation.members}</RecordsCell>
		<RecordsCell kind="figure" label="Messages">{conversation.messageCount}</RecordsCell>
		<RecordsCell label="Last message">{keptMomentOf(conversation.lastMessageAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
