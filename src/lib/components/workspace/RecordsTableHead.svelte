<script lang="ts" generics="Row">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { headSectionClasses, headerCellClasses, wideOnlyCellClasses, checkboxClasses } from './recordsTableStyles';
	import { isBoxTicked, sortDirections, type RecordsColumn, type RecordsSort, type SortDirection } from './recordsTable';

	let {
		columns,
		sort,
		isSelectable,
		isEverythingSelected,
		onSort,
		onSelectEverything
	}: {
		columns: RecordsColumn<Row>[];
		sort: RecordsSort | null;
		isSelectable: boolean;
		isEverythingSelected: boolean;
		onSort: (key: string) => void;
		onSelectEverything: (isSelected: boolean) => void;
	} = $props();

	const sortArrows = { ascending: 'arrowUp', descending: 'arrowDown' } as const;
</script>

{#snippet sortButton(column: RecordsColumn<Row>, direction: SortDirection | undefined)}
	<button type="button" onclick={() => onSort(column.key)} class="inline-flex items-center gap-1 hover:underline">
		{column.label}
		<LineIcon kind={sortArrows[direction ?? sortDirections.ascending]} class={['h-3.5 w-3.5', direction === undefined ? 'text-ink-faint' : ''].join(' ')} />
	</button>
{/snippet}

<thead class={headSectionClasses}>
	<tr>
		{#if isSelectable}
			<th class={`${headerCellClasses} w-4`}>
				<input
					type="checkbox"
					aria-label="Select every row"
					checked={isEverythingSelected}
					onchange={(event) => onSelectEverything(isBoxTicked(event))}
					class={checkboxClasses}
				/>
			</th>
		{/if}
		{#each columns as column (column.key)}
			{@const isSorted = sort?.key === column.key}
			{@const direction = isSorted ? sort?.direction : undefined}
			<th
				scope="col"
				aria-sort={direction ?? 'none'}
				class={[headerCellClasses, column.isFigure && 'text-right', column.isWideOnly && wideOnlyCellClasses]}
			>
				{#if column.sortValue === undefined}
					{column.label}
				{:else}
					{@render sortButton(column, direction)}
				{/if}
			</th>
		{/each}
	</tr>
</thead>
