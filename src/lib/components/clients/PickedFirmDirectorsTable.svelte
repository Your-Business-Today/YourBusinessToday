<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { PickedFirmDirector } from '$lib/data/pickedProspects/pickedFirmDirector';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { directors, emptyMessage }: { directors: PickedFirmDirector[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<PickedFirmDirector>[] = [
		{ key: 'name', label: 'Director' },
		{ key: 'known', label: 'What we hold' },
		{ key: 'open', label: '' }
	];
</script>

<RecordsTable label="Directors of the firm" {columns} rows={directors} keyOf={(director) => director.officerId} {emptyMessage}>
	{#snippet cells(director)}
		{@const held = director.held}
		<RecordsCell kind="link">{director.name}</RecordsCell>
		<RecordsCell>
			{#if held === null}
				Not on the People register yet.
			{:else}
				{held.headline ?? 'No profile facts yet.'} · {held.connectionCount} {held.connectionCount === 1 ? 'connection' : 'connections'}
			{/if}
		</RecordsCell>
		<RecordsCell kind="actions">
			{#if held === null}
				<form method="POST" action="?/holdDirector">
					<input type="hidden" name="officerId" value={director.officerId} />
					<Button type="submit" look="secondary">Add to People</Button>
				</form>
			{:else}
				<a href={`/people/${held.personId}`} class="text-sm text-positive hover:underline">Facts, connections and notes</a>
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
