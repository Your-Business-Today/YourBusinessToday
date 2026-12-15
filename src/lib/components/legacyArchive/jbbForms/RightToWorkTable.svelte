<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RightToWorkCheckCell from './RightToWorkCheckCell.svelte';
	import { expiryOf, outcomeOf } from '$lib/legacyArchives/jbb/forms/rightToWorkStanding';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import type { ArchivedRightToWorkCheck } from '$lib/legacyArchives/jbb/forms/archivedRightToWorkCheck';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { checks, asAtDay, evidenceFileNames }: { checks: ArchivedRightToWorkCheck[]; asAtDay: string; evidenceFileNames: Record<string, string> } =
		$props();

	const columns: RecordsColumn<ArchivedRightToWorkCheck>[] = [
		{ key: 'who', label: 'Who' },
		{ key: 'engaged', label: 'Engaged', isWideOnly: true },
		{ key: 'check', label: 'Check' },
		{ key: 'expiry', label: 'Expiry' },
		{ key: 'outcome', label: 'Outcome' }
	];
	const evidenceNameOf = ({ evidenceUploadId }: ArchivedRightToWorkCheck) => evidenceFileNames[evidenceUploadId] ?? '';
</script>

<RecordsTable label="Right to work checks" {columns} rows={checks} keyOf={(check) => check.checkId} emptyMessage="No checks here.">
	{#snippet cells(check)}
		{@const expiry = expiryOf(check, asAtDay)}
		{@const outcome = outcomeOf(check)}
		<RecordsCell label="Who">
			<span class="block font-semibold">{check.personName}</span>
			{#if check.jobRole !== ''}<span class="block text-xs text-ink-subtle">{check.jobRole}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Engaged" isWideOnly>
			{check.engagedAs}
			{#if check.engagedSince !== ''}<span class="block text-xs text-ink-subtle">engaged since {keptDateOf(check.engagedSince)}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Check"><RightToWorkCheckCell {check} /></RecordsCell>
		<RecordsCell label="Expiry">
			<Badge label={expiry.label} tone={expiry.tone} />
			{#if check.followUpOn !== ''}<span class="mt-1 block text-xs text-ink-subtle">follow up {keptDateOf(check.followUpOn)}</span>{/if}
		</RecordsCell>
		<RecordsCell label="Outcome">
			<Badge label={outcome.label} tone={outcome.tone} />
			{#if evidenceNameOf(check) !== ''}<span class="mt-1 block text-xs text-ink-subtle">Evidence: {evidenceNameOf(check)}</span>{/if}
			{#if check.confirmedOn !== ''}<span class="mt-1 block text-xs text-ink-subtle">confirmed {keptDateOf(check.confirmedOn)}</span>{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
