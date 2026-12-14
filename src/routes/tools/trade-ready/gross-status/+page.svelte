<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import GrossStatusForm from '$lib/components/tradeReady/GrossStatusForm.svelte';
	import GrossStatusGuide from '$lib/components/tradeReady/GrossStatusGuide.svelte';
	import GrossStatusResult from '$lib/components/tradeReady/GrossStatusResult.svelte';
	import { leadClasses, panelClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { workingArrangements } from '$lib/data/tradeReady/checklistAnswers';
	import { businessForms } from '$lib/data/tradeReady/grossStatus/grossStatusAnswers';
	import { grossStatusCheckFor } from '$lib/data/tradeReady/grossStatus/grossStatusCheck';

	const context = tradeReady();
	const { grossStatus: wording } = $derived(context.wording);
	const { device, rules } = context;
	const { grossStatus } = device;
	const answers = $derived(device.answers);
	const formFromAnswers = $derived(answers.workingArrangement === workingArrangements.limitedCompany ? businessForms.limitedCompany : businessForms.soleTrader);
	const form = $derived(grossStatus.form ?? formFromAnswers);
	const grossAnswers = $derived(grossStatus.answersAs(form));
	const check = $derived(grossStatusCheckFor(grossAnswers, rules));
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
</section>
<section class={panelClasses} aria-label={wording.heading}>
	<GrossStatusForm {form} />
	<GrossStatusResult {check} {form} people={grossAnswers.people} />
</section>
<GrossStatusGuide />
