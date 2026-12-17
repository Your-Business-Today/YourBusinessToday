<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
	import { briefWords } from './morningBriefWords';
	import type { BriefUnreadRoom } from '$lib/data/morningBrief/morningBrief';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rooms }: { rooms: BriefUnreadRoom[] } = $props();

	const columns: RecordsColumn<BriefUnreadRoom>[] = [
		{ key: 'room', label: 'Room', sortValue: (room) => room.name },
		{ key: 'unread', label: 'Unread', isFigure: true, sortValue: (room) => room.unreadCount }
	];
</script>

<DashboardPanel title={briefHeadings.unread} count={rooms.length}>
	<RecordsTable label={briefHeadings.unread} {columns} rows={rooms} keyOf={(room) => room.roomId} emptyMessage={briefWords.nothingUnread} isDense>
		{#snippet cells(room)}
			<RecordsCell kind="link" label="Room" href={room.href}>{room.name}</RecordsCell>
			<RecordsCell kind="figure" label="Unread">{room.unreadCount}</RecordsCell>
		{/snippet}
	</RecordsTable>
</DashboardPanel>
