<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import type { BankRuleRow } from '$lib/data/books/page/bankRuleRows';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import BankRuleModal from './BankRuleModal.svelte';
	import BooksPressButton from './BooksPressButton.svelte';

	let { rules, otherAccounts, choices }: { rules: BankRuleRow[]; otherAccounts: BillingChoice[]; choices: BankMatchChoices } = $props();

	let isSetting = $state(false);
</script>

<DashboardPanel title="Bank rules" count={rules.length} isPadded>
	{#snippet actions()}
		<Button onclick={() => (isSetting = true)}>Set a rule</Button>
	{/snippet}
	{#if rules.length === 0}
		<p class="text-sm text-ink-subtle">No rule yet. A rule matches every line from one counterparty by itself, such as a software subscription.</p>
	{/if}
	<ul class="flex flex-col gap-3">
		{#each rules as rule (rule.id)}
			<li class="flex flex-wrap items-center justify-between gap-2 text-sm text-ink">
				<span>{rule.saysWhat}</span>
				<BooksPressButton action="?/deleteBankRule" fields={{ bankRuleId: rule.id }} look="ghost" savingLabel="Taking out…">Take the rule out</BooksPressButton>
			</li>
		{/each}
	</ul>
</DashboardPanel>
<BankRuleModal {choices} {otherAccounts} bind:isOpen={isSetting} />
