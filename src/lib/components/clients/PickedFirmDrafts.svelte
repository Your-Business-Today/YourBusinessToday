<script lang="ts">
	import ApproachDraft from '$lib/components/approaches/ApproachDraft.svelte';
	import type { ProspectApproach } from '$lib/data/approaches/approach';

	let { drafts, columnCount }: { drafts: ProspectApproach[]; columnCount: number } = $props();
</script>

<tr class="border-b border-hairline-strong bg-night">
	<td colspan={columnCount} class="p-0">
		{#each drafts as draft (draft.id)}
			<ApproachDraft approach={draft} />
		{/each}
	</td>
</tr>
