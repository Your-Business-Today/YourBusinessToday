<script lang="ts">
	import { inputClasses, quietButtonClasses, selectClasses } from '$lib/components/site/formStyles';
	import { RegisterQueries } from '$lib/legacyArchives/jbb/sales/leadRegisterViews';

	let {
		action,
		view,
		search,
		strategyId,
		strategies
	}: { action: string; view: string; search: string; strategyId: string; strategies: { strategyId: string; name: string }[] } = $props();

	const placeholder = 'Search name, company, postcode, ref';
</script>

<form method="get" {action} class="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3">
	<input type="hidden" name={RegisterQueries.stage} value={view} />
	<input type="search" name={RegisterQueries.search} value={search} {placeholder} aria-label={placeholder} class="{inputClasses} w-full min-w-0 sm:w-auto sm:flex-1" />
	<select name={RegisterQueries.strategy} value={strategyId} aria-label="Strategy" class="{selectClasses} w-full sm:w-56">
		<option value="">All strategies</option>
		{#each strategies as strategy (strategy.strategyId)}
			<option value={strategy.strategyId}>{strategy.name}</option>
		{/each}
	</select>
	<button type="submit" class={quietButtonClasses}>Search</button>
</form>
