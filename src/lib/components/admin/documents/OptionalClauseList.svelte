<script lang="ts">
	import OptionalClauseCard from './OptionalClauseCard.svelte';
	import type { OptionalClauseReading } from '$lib/data/optionalClauseReading';

	let { clauses }: { clauses: OptionalClauseReading[] } = $props();
</script>

{#if clauses.length > 0}
	<section class="flex flex-col gap-6 border-t border-line pt-8 print:hidden">
		<h2 class="font-display text-xl text-ink">Optional clauses</h2>
		<p class="text-sm text-ink-subtle">Kept apart from the standard text and chosen for each client’s pack.</p>
		{#each clauses as clause (clause.slug)}
			<OptionalClauseCard {clause} />
		{/each}
	</section>
{/if}
