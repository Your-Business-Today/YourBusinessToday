<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { outboxStandingBadges } from './outboxStandingBadges';
	import type { OutboxEntry } from '$lib/data/approaches/outboxEntry';

	let { entries, selectedId, onSelect }: { entries: OutboxEntry[]; selectedId: string | null; onSelect: (entry: OutboxEntry) => void } = $props();

	const rowClasses = 'flex w-full flex-col gap-1 border-b border-hairline px-5 py-3 text-left transition last:border-b-0 hover:bg-carriage-raised';
	const selectedClasses = 'bg-carriage-raised shadow-[inset_3px_0_0_currentColor] text-daylight';
</script>

{#if entries.length === 0}
	<p class="px-5 py-12 text-center text-chalk-subtle">No approach email has been sent yet.</p>
{/if}
<ul aria-label="Sent approach emails">
	{#each entries as entry (entry.id)}
		{@const badge = outboxStandingBadges[entry.standing]}
		<li>
			<button type="button" aria-current={entry.id === selectedId} class={[rowClasses, entry.id === selectedId && selectedClasses]} onclick={() => onSelect(entry)}>
				<span class="flex items-baseline justify-between gap-3">
					<span class="truncate font-display text-sm font-semibold text-chalk">{entry.firmName}</span>
					<span class="shrink-0 text-xs text-chalk-subtle">{entry.sentAt === null ? 'Not sent' : formatUkDateTime(entry.sentAt)}</span>
				</span>
				<span class="flex items-center justify-between gap-3">
					<span class="truncate text-sm text-chalk-muted">{entry.subject}</span>
					<Badge label={badge.label} tone={badge.tone} />
				</span>
			</button>
		</li>
	{/each}
</ul>
