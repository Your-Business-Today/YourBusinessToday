<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { emailStateLabels, emailStateOf, emailStates, pickedReason, type EmailState, type PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPounds } from '$lib/data/filedFigures';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { prospects }: { prospects: PickedProspect[] } = $props();

	const columns: RecordsColumn<PickedProspect>[] = [
		{ key: 'firm', label: 'Firm', sortValue: (prospect) => prospect.name },
		{ key: 'why', label: 'Why it was picked', isWideOnly: true },
		{ key: 'cash', label: 'Cash at bank', isFigure: true, sortValue: (prospect) => prospect.cash },
		{ key: 'email', label: 'Email' },
		{ key: 'picked', label: 'Picked', sortValue: (prospect) => prospect.pickedAt }
	];

	const emailTones: Record<EmailState, BadgeTone> = {
		[emailStates.found]: 'positive',
		[emailStates.noneFound]: 'neutral',
		[emailStates.notLookedFor]: 'notStarted'
	};
</script>

<RecordsTable label="Firms picked by YBT" {columns} rows={prospects} keyOf={(prospect) => prospect.companyNumber} emptyMessage="Nothing picked yet: YBT picks firms each morning from the accounts it has read.">
	{#snippet cells(prospect)}
		{@const emailState = emailStateOf(prospect)}
		<RecordsCell>
			{prospect.name === '' ? prospect.companyNumber : prospect.name}
			{#if prospect.clientId !== null}
				<a href={`/clients/${prospect.clientId}`} class="ml-2 text-xs text-go hover:underline">on the register</a>
			{/if}
			<br /><span class="text-xs text-chalk-subtle">{prospect.companyNumber} · {prospect.registeredAddress}</span>
		</RecordsCell>
		<RecordsCell isWideOnly>{pickedReason(prospect)}</RecordsCell>
		<RecordsCell kind="figure">{formatPounds(prospect.cash)}</RecordsCell>
		<RecordsCell>
			{#if emailState === emailStates.found}
				<a href={prospect.emailSourceUrl} target="_blank" rel="noreferrer" class="text-go hover:underline">{prospect.email}</a>
			{:else}
				<Badge label={emailStateLabels[emailState]} tone={emailTones[emailState]} />
			{/if}
		</RecordsCell>
		<RecordsCell>{formatBritishDate(prospect.pickedAt.slice(0, 10))}</RecordsCell>
	{/snippet}
</RecordsTable>
