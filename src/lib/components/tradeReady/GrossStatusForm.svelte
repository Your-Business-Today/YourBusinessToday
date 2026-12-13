<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import FormField from '$lib/components/site/FormField.svelte';
	import { businessForms, grossQuestions, type BusinessForm, type GrossReply } from '$lib/data/tradeReady/grossStatus/grossStatusAnswers';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import ChoiceChips from './ChoiceChips.svelte';
	import MoneyField from './MoneyField.svelte';

	let { form }: { form: BusinessForm } = $props();

	const context = tradeReady();
	const { grossStatus: wording } = $derived(context.wording);
	const { grossStatus } = context.device;
	const plain = (label: string): Choice => ({ label, detail: '' });
	const formChoices = $derived(Object.values(businessForms).map((key): [BusinessForm, Choice] => [key, plain(wording.forms[key])]));
	const replyChoices = $derived(Object.entries(wording.replies).map(([key, label]): [GrossReply, Choice] => [key as GrossReply, plain(label)]));
	const isSoleTrader = $derived(form === businessForms.soleTrader);
	const { peopleLabel, turnoverHint, questions } = $derived(wording);
</script>

<form class="flex flex-col gap-5" onsubmit={(event) => event.preventDefault()} novalidate>
	<ChoiceChips label={wording.formLabel} choices={formChoices} picked={form} onPick={(picked) => (grossStatus.form = picked)} />
	{#if !isSoleTrader}
		<FormField label={peopleLabel[form === businessForms.partnership ? 'partnership' : 'limitedCompany']}>
			<input id="gross-people" bind:value={grossStatus.people} type="text" inputmode="numeric" autocomplete="off" class="min-h-11 font-mono" />
		</FormField>
	{/if}
	<MoneyField
		id="gross-turnover"
		label={wording.turnoverLabel}
		hint={isSoleTrader ? turnoverHint.soleTrader : turnoverHint.business}
		bind:value={grossStatus.turnover}
	/>
	{#each grossQuestions as question (question)}
		{@const { question: asked, hint } = questions[question]}
		<div data-question={question}>
			<ChoiceChips label={asked} {hint} choices={replyChoices} picked={grossStatus.replies[question]} onPick={(reply) => grossStatus.reply(question, reply)} />
		</div>
	{/each}
</form>
