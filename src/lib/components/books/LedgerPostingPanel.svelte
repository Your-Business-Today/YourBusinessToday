<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { JournalChoices } from '$lib/data/books/presses/journalChoices';
	import JournalModal from './JournalModal.svelte';
	import MonthEndEntryModal from './MonthEndEntryModal.svelte';

	let { choices }: { choices: JournalChoices } = $props();

	let isPostingJournal = $state(false);
	let isAccruing = $state(false);
	let isSpreading = $state(false);
</script>

<DashboardPanel title="Post to the ledger" isPadded>
	<div class="flex flex-wrap gap-2">
		<Button onclick={() => (isPostingJournal = true)}>Post a journal</Button>
		<Button onclick={() => (isAccruing = true)}>Accrue a cost not yet billed</Button>
		<Button onclick={() => (isSpreading = true)}>Spread a cost paid up front</Button>
	</div>
</DashboardPanel>
<JournalModal {choices} bind:isOpen={isPostingJournal} />
<MonthEndEntryModal {choices} isPrepayment={false} bind:isOpen={isAccruing} />
<MonthEndEntryModal {choices} isPrepayment bind:isOpen={isSpreading} />
