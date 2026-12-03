<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import OwnerPicker from '$lib/components/projects/internalWork/OwnerPicker.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { taskStatusTones } from '$lib/components/projects/internalWork/internalWorkStyles';
	import { inputAskedStatusTone, teamWorkAreaDotClasses } from './teamWorkAreaStyles';
	import { documentInputArea, inputAskedStatusLabel, teamWorkAreaLabels } from '$lib/data/teamWorkArea';
	import { internalStatusLabels } from '$lib/data/internalStatus';
	import { isPastDue } from '$lib/data/dueDate';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { TeamPerson } from '$lib/data/teamPeople';
	import { isNextMoveWithOwners, type TeamWorkItem } from '$lib/data/organisationTeamWork';

	let { items, peopleByProduct }: { items: TeamWorkItem[]; peopleByProduct: Record<string, TeamPerson[]> } = $props();

	function ownerNamesOf(item: TeamWorkItem): string {
		const people = peopleByProduct[item.productId] ?? [];
		const owners = people.filter((person) => item.assigneeIds.includes(person.id));
		return owners.map((owner) => owner.name).join(', ');
	}

	function statusLabelOf(item: TeamWorkItem): string {
		if (item.status === null) return inputAskedStatusLabel;
		return internalStatusLabels[item.status];
	}

	function statusToneOf(item: TeamWorkItem): BadgeTone {
		if (item.status === null) return inputAskedStatusTone;
		return taskStatusTones[item.status];
	}

	function nextMoveNoteOf(item: TeamWorkItem): string | null {
		if (isNextMoveWithOwners(item)) return null;
		const people = peopleByProduct[item.productId] ?? [];
		const movers = people.filter((person) => item.nextActionIds.includes(person.id));
		return `Next move: ${movers.map((mover) => mover.name).join(', ')}`;
	}

	const columns: RecordsColumn<TeamWorkItem>[] = [
		{ key: 'item', label: 'Item', sortValue: (item) => item.title },
		{ key: 'area', label: 'Department', sortValue: (item) => teamWorkAreaLabels[item.area] },
		{ key: 'product', label: 'Product', sortValue: (item) => item.productName },
		{ key: 'owner', label: 'Owner', sortValue: ownerNamesOf },
		{ key: 'status', label: 'Status', sortValue: statusLabelOf },
		{ key: 'dueDate', label: 'Due date', sortValue: (item) => item.dueDate ?? '' }
	];
	const noDueDate = '—';
</script>

<RecordsTable
	label="Everything open across the team"
	{columns}
	rows={items}
	keyOf={(item) => item.id}
	hrefOf={(item) => item.href}
	isCardsOnPhone
	emptyMessage="Nothing open here."
>
	{#snippet cells(item)}
		{@const isLate = isPastDue(item.dueDate, false)}
		<RecordsCell kind="link" href={item.href}>{item.title}</RecordsCell>
		<RecordsCell label="Department">
			<span class="inline-flex items-center gap-2">
				<span class={['h-2 w-2 shrink-0 rounded-full', teamWorkAreaDotClasses[item.area]]} aria-hidden="true"></span>
				{teamWorkAreaLabels[item.area]}
			</span>
		</RecordsCell>
		<RecordsCell label="Product">{item.productName}</RecordsCell>
		<RecordsCell label="Owner">
			{@const nextMoveNote = nextMoveNoteOf(item)}
			{#if item.area === documentInputArea}
				{ownerNamesOf(item)}
			{:else}
				<OwnerPicker taskId={item.id} ownerIds={item.assigneeIds} people={peopleByProduct[item.productId] ?? []} isNamesShown />
			{/if}
			{#if nextMoveNote !== null}
				<span class="block text-xs text-caution">{nextMoveNote}</span>
			{/if}
		</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={statusLabelOf(item)} tone={statusToneOf(item)} /></RecordsCell>
		<RecordsCell label="Due date" tone={isLate ? 'negative' : 'plain'}>
			{item.dueDate === null ? noDueDate : formatBritishDate(item.dueDate)}
		</RecordsCell>
	{/snippet}
</RecordsTable>
