<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import MailHandleForm from './MailHandleForm.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { organisationHref, organisationPages } from '$lib/components/organisations/organisationPages';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { MailHandle } from '$lib/data/mailHandles/mailHandleRules';
	import type { CompanySendingToday } from '$lib/data/companyMail/companySending';

	let {
		organisationName,
		mailHandle,
		sendingToday,
		canManage,
		isStaff
	}: { organisationName: string; mailHandle: MailHandle | null; sendingToday: CompanySendingToday | null; canManage: boolean; isStaff: boolean } = $props();
</script>

<DashboardPanel title="Email address" isPadded>
	<div class="flex flex-col gap-4">
		{#if mailHandle === null}
			<p class="text-sm text-ink-subtle">{organisationName} has not chosen a handle yet. The handle makes its email address, and once chosen it is fixed.</p>
			{#if canManage}
				<MailHandleForm action="?/chooseMailHandle" submitLabel="Choose handle" />
			{/if}
		{:else}
			<p class="min-w-0 wrap-anywhere font-medium">{mailHandle.address}</p>
			<p class="text-sm text-ink-subtle">Handle {mailHandle.handle}, chosen {formatBritishDate(mailHandle.chosenAt)}. Mail to this address arrives in {organisationName}'s Inbox, and its Claude triages it as it triages any mailbox.</p>
			<p class="text-sm text-ink-subtle">Invoices, chasers, quotes and signing requests go out from this address in {organisationName}'s name, and replies come back to the Inbox.</p>
			{#if sendingToday !== null}
				<p class="text-sm">{sendingToday.sentToday} of {sendingToday.limit} emails sent from it today.</p>
			{/if}
			<a href={organisationHref(mailHandle.organisationId, organisationPages.inbox)} class={`${panelButtonClasses} self-start`}>Open the Inbox</a>
			{#if isStaff}
				<MailHandleForm action="?/changeMailHandle" submitLabel="Change handle" />
			{/if}
		{/if}
	</div>
</DashboardPanel>
