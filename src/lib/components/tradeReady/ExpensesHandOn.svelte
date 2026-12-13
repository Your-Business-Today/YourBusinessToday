<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import { workingArrangements } from '$lib/data/tradeReady/checklistAnswers';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';

	let { total, onUse }: { total: number; onUse: (total: number) => void } = $props();

	const context = tradeReady();
	const { expenses } = $derived(context.wording);
	const { device } = context;
	const answers = $derived(device.answers);
	const isLimitedCompany = $derived(answers.workingArrangement === workingArrangements.limitedCompany);
</script>

<div class="flex flex-col gap-3 border-t border-line pt-3">
	{#if isLimitedCompany}<p class="text-sm text-ink-muted">{expenses.limitedCompany}</p>{/if}
	<Button look="primary" size="large" onclick={() => onUse(total)}>{expenses.useInRefundCheck(formatPounds(total))}</Button>
</div>
