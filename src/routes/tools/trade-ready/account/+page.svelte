<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import AccountSavePanel from '$lib/components/tradeReady/AccountSavePanel.svelte';
	import ReminderChoice from '$lib/components/tradeReady/ReminderChoice.svelte';
	import { leadClasses, panelClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';

	let { data, form } = $props();

	const context = tradeReady();
	const { account: wording } = $derived(context.wording);
	const { tradeReadyAccount: account } = $derived(data);
	const signInAddress = `/account/sign-in?next=${encodeURIComponent(tradeReadyPaths.account)}`;
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
</section>
{#if form?.message}<p role="alert" class="rounded-md bg-negative-ground p-4 text-ink">{form.message}</p>{/if}
{#if account === null}
	<section class={panelClasses} aria-label={wording.signInOrCreate}>
		<p class="text-ink-muted">{wording.signedOutLead}</p>
		<div><Button look="primary" size="large" href={signInAddress}>{wording.signInOrCreate}</Button></div>
	</section>
{:else}
	<p class={smallPrintClasses}>{wording.signedInAs(account.email)}</p>
	<AccountSavePanel save={account.save} />
	<ReminderChoice hasAskedForReminders={account.hasAskedForReminders} hasSave={account.save !== null} />
{/if}
