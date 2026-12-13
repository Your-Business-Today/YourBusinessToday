<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { quarterlyUpdateDueDays } from '$lib/data/tradeReady/makingTaxDigital/nextQuarterlyUpdate';
	import { diaryStep, readinessSteps, stepsReady, type ReadinessStep } from '$lib/data/tradeReady/makingTaxDigital/readinessSteps';
	import { asWidth } from '$lib/data/tradeReady/tradeReadyFormatting';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { makingTaxDigital: wording, refund } = $derived(context.wording);
	const { makingTaxDigital } = context.device;
	const { steps, diary } = $derived(wording);
	const ready = $derived(stepsReady(makingTaxDigital.ticks));
	const dueDays = quarterlyUpdateDueDays();

	function wordingOf(step: ReadinessStep): Choice {
		if (step === diaryStep) return { label: diary.label, detail: diary.detail(dueDays) };
		return steps[step];
	}

	function tickFrom(step: ReadinessStep, event: Event & { currentTarget: HTMLInputElement }): void {
		const { checked } = event.currentTarget;
		makingTaxDigital.tick(step, checked);
	}
</script>

<section class={panelClasses} aria-label={wording.readyHeading} id="readiness">
	<h2 class="font-display text-xl font-medium">{wording.readyHeading}</h2>
	<p class="text-ink-muted">{wording.readyLead}</p>
	<p class="font-semibold" data-ready-score>{wording.readyScore(ready, readinessSteps.length)}</p>
	<div class="h-2 overflow-hidden rounded-full bg-raised" aria-hidden="true">
		<div class="h-full bg-action" {@attach (bar) => bar.style.setProperty('width', asWidth(ready / readinessSteps.length))}></div>
	</div>
	{#each readinessSteps as step (step)}
		{@const { label, detail } = wordingOf(step)}
		<label class="flex min-h-11 cursor-pointer items-start gap-3 border-t border-line pt-3">
			<input type="checkbox" class="mt-1 size-5" data-step={step} checked={makingTaxDigital.ticks[step] === true} onchange={(event) => tickFrom(step, event)} />
			<span class="flex flex-col"><span class="font-medium">{label}</span><span class="text-sm text-ink-subtle">{detail}</span></span>
		</label>
	{/each}
	<p class={smallPrintClasses}>{refund.guidance}</p>
</section>
