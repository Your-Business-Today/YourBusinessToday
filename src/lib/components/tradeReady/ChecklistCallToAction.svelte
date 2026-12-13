<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import { isAnsweredInFull } from '$lib/data/tradeReady/checklistAnswers';
	import { exampleRefund } from '$lib/data/tradeReady/refundCheckEstimate';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';

	const context = tradeReady();
	const { refund } = $derived(context.wording);
	const { device, rules } = context;
	const callToAction = $derived(isAnsweredInFull(device.answers) ? refund.openChecklist : refund.startChecklist);
</script>

<div class="flex flex-col gap-2">
	<Button look="primary" size="large" href={tradeReadyPaths.checklist}>{callToAction}</Button>
	<p class="text-sm text-ink-subtle">{refund.checklistPromise}</p>
	<p class="text-sm text-ink-subtle">{refund.example(formatPounds(exampleRefund(rules)))}</p>
</div>
