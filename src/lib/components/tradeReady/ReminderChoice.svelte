<script lang="ts">
	import { enhance } from '$app/forms';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import { reminderAnswers } from '$lib/data/tradeReady/account/reminderAnswers';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	let { hasAskedForReminders, hasSave }: { hasAskedForReminders: boolean; hasSave: boolean } = $props();

	const context = tradeReady();
	const { account: wording } = $derived(context.wording);
</script>

<section class={panelClasses} aria-label={wording.remindersHeading}>
	<h2 class="font-display text-xl font-medium">{wording.remindersHeading}</h2>
	<p class="text-ink-muted">{wording.remindersLead}</p>
	{#if !hasSave}
		<p>{wording.remindersNeedSave}</p>
	{:else}
		<p class="font-medium" data-reminders-state>{hasAskedForReminders ? wording.remindersOn : wording.remindersOff}</p>
		<form method="POST" action="?/setReminders" use:enhance class="flex flex-col gap-3">
			<input type="hidden" name="language" value={context.language} />
			{#if hasAskedForReminders}
				<input type="hidden" name="hasAskedForReminders" value={reminderAnswers.no} />
				<div><Button size="large" type="submit">{wording.turnRemindersOff}</Button></div>
			{:else}
				<p class={smallPrintClasses}>{wording.remindersConsent}</p>
				<input type="hidden" name="hasAskedForReminders" value={reminderAnswers.yes} />
				<div><Button look="primary" size="large" type="submit">{wording.turnRemindersOn}</Button></div>
			{/if}
		</form>
	{/if}
</section>
