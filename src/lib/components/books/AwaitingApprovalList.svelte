<script lang="ts">
	import { describeApprovalStanding } from '$lib/data/books/approvals/describeApprovalStanding';
	import type { AwaitingRecord } from '$lib/data/books/approvals/awaitingApproval';
	import ApprovalDecisionForms from './ApprovalDecisionForms.svelte';

	/** What the list holds, how a row is opened and decided, and what it says when nothing waits. */
	type ListOf = { heading: string; emptyMessage: string; idField: string; actions: { approve: string; sendBack: string }; hrefOf: (id: string) => string | null };

	let { records, listOf, canApprove }: { records: AwaitingRecord[]; listOf: ListOf; canApprove: boolean } = $props();
</script>

<section class="flex flex-col gap-3">
	<h3 class="font-display text-base font-bold text-ink">{listOf.heading}</h3>
	{#if records.length === 0}
		<p class="text-sm text-ink-subtle">{listOf.emptyMessage}</p>
	{/if}
	<ul class="flex flex-col divide-y divide-line">
		{#each records as record (record.id)}
			{@const href = listOf.hrefOf(record.id)}
			<li class="flex flex-col gap-2 py-3">
				{#if href === null}
					<p class="font-semibold text-ink">{record.name}</p>
				{:else}
					<a {href} class="font-semibold text-ink underline">{record.name}</a>
				{/if}
				<p class="text-sm text-ink-subtle">{describeApprovalStanding(record.standing)}</p>
				{#if canApprove}
					<ApprovalDecisionForms actions={listOf.actions} fields={{ [listOf.idField]: record.id }} />
				{/if}
			</li>
		{/each}
	</ul>
</section>
