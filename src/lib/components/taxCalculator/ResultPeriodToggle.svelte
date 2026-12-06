<script lang="ts">
	import { resultPeriodsFor, type ResultPeriod } from '$lib/data/taxCalculator/resultPeriods';

	let { period = $bindable(), isSelfEmployed }: { period: ResultPeriod; isSelfEmployed: boolean } = $props();
</script>

<div class="inline-flex flex-wrap rounded-md border border-line bg-page p-1" role="group" aria-label="Show amounts">
	{#each resultPeriodsFor(isSelfEmployed) as option (option.period)}
		<button
			type="button"
			aria-pressed={period === option.period}
			onclick={() => (period = option.period)}
			class="min-h-10 rounded-md px-3 text-sm sm:px-4 text-ink-muted transition hover:text-ink aria-pressed:bg-action
				aria-pressed:font-medium aria-pressed:text-page"
		>
			{option.label}
		</button>
	{/each}
</div>
