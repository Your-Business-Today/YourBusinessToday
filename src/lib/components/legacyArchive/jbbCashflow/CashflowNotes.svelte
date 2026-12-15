<script lang="ts">
	import { cashflowSourceNotes } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowSourceNotes';
</script>

<aside class="space-y-3 rounded-md border border-line bg-raised px-4 py-4">
	<h3 class="text-sm font-medium text-ink-subtle">Where these figures come from</h3>
	{#each cashflowSourceNotes as note (note.subject)}
		<p class="text-xs text-ink-subtle">
			<span class="font-semibold text-ink">{note.subject}</span>
			{note.text}
		</p>
	{/each}
</aside>
