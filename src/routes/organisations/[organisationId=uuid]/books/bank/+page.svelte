<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import BankLinesTable from '$lib/components/books/BankLinesTable.svelte';
	import BankFeedPanel from '$lib/components/books/BankFeedPanel.svelte';
	import BankRulesPanel from '$lib/components/books/BankRulesPanel.svelte';
	import BankStatementModal from '$lib/components/books/BankStatementModal.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import { bankTabsOf } from '$lib/components/books/bankTabs';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { bankLinesOnTab, type BankTabKey } from '$lib/data/books/page/bankLineRows';

	let { data, form } = $props();

	const bankTitle = framePageLabels.bank;
	const emptyMessages: Record<BankTabKey, string> = {
		toMatch: 'Every line is matched to what it was.',
		matched: 'No line is matched yet. Match each line here, or your Claude matches it through the Your Business Today connector.',
		all: 'No bank statement has been brought in yet. Bring one in here, or your Claude brings one in through the Your Business Today connector.'
	};
	const { bank, bankFeed, bankRules, booksOrganisation, canManageBooks, matchChoices } = $derived(data);
	const feedMessage = $derived(form !== null && 'feedMessage' in form ? form.feedMessage : undefined);
	const pressMessage = $derived(form !== null && 'pressMessage' in form ? form.pressMessage : undefined);
	let selectedTab: BankTabKey = $state('toMatch');
	let isBringingIn = $state(false);
	const tabs = $derived(bankTabsOf(bank.lines));
	const shownLines = $derived(bankLinesOnTab(bank.lines, selectedTab));
</script>

<svelte:head>
	<title>{bankTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={bankTitle}>
	{#snippet actions()}
		<Button look="primary" onclick={() => (isBringingIn = true)}>Bring in a statement</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">{bank.standing}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Bank feed">
		<BankFeedPanel standing={bankFeed} canManage={canManageBooks} {feedMessage} />
	</DashboardPanel>
	<nav aria-label="Bank statement lines by whether they are matched">
		<TabStrip {tabs} bind:selectedKey={() => selectedTab, (key) => (selectedTab = key as BankTabKey)} />
	</nav>
	<DashboardPanel>
		<div class="overflow-x-auto">
			<BankLinesTable lines={shownLines} emptyMessage={emptyMessages[selectedTab]} choices={matchChoices} />
		</div>
	</DashboardPanel>
	<BankRulesPanel rules={bankRules.rules} otherAccounts={bankRules.otherAccounts} choices={matchChoices} />
</div>
<BankStatementModal bind:isOpen={isBringingIn} />
