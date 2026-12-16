<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { HeldTrustFact } from '$lib/data/trustAndSecurity/trustFact';
	import { trustFactNames } from '$lib/data/trustAndSecurity/trustFactKeys';

	let { facts }: { facts: HeldTrustFact[] } = $props();

	function checkedLine(fact: HeldTrustFact): string {
		const checked = `Checked ${formatBritishDate(fact.lastCheckedOn)}`;
		if (fact.lapsesOn === null) return checked;
		return `${checked}, lapses ${formatBritishDate(fact.lapsesOn)}`;
	}
</script>

{#if facts.length === 0}
	<EmptyState message="No fact is recorded yet. The page shows each one as still to confirm." />
{:else}
	<ul class="flex flex-col divide-y divide-line">
		{#each facts as fact (fact.key)}
			<li class="flex flex-col gap-1 px-5 py-4">
				<span class="font-display text-xs text-ink-subtle">{trustFactNames[fact.key]}</span>
				{#if fact.hasLapsed}
					<Badge label="Lapsed, off the page" tone="warning" />
				{/if}
				<p class="text-ink">{fact.statement}</p>
				<p class="text-xs text-ink-faint">
					{checkedLine(fact)}
				</p>
			</li>
		{/each}
	</ul>
{/if}
