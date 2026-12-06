<script lang="ts">
	let { columnCount, rowCount = 4 }: { columnCount: number; rowCount?: number } = $props();

	const cellWidths = ['w-3/4', 'w-1/2', 'w-2/3', 'w-5/12'];
</script>

{#each { length: rowCount } as _, rowIndex (rowIndex)}
	<tr class="border-b border-line last:border-b-0" aria-hidden="true">
		{#each { length: columnCount } as _, columnIndex (columnIndex)}
			<td class="h-12 px-4 align-middle md:px-6">
				<span class={`block h-3.5 animate-skeleton-breath rounded bg-raised ${cellWidths[(rowIndex + columnIndex) % cellWidths.length]}`}></span>
			</td>
		{/each}
	</tr>
{/each}
