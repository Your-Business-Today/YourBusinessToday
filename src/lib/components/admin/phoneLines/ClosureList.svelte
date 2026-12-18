<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import { closureWords } from '$lib/data/phoneLines/callWords';
	import type { PhoneLineClosure } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';

	let { closures }: { closures: PhoneLineClosure[] } = $props();
</script>

<ul class="flex flex-col divide-y divide-line">
	{#each closures as closure (closure.id)}
		<li class="flex flex-wrap items-center justify-between gap-3 py-2">
			<p class="min-w-0 text-sm text-ink">{closureWords(closure)}</p>
			<form method="POST" action="?/removeClosure">
				<input type="hidden" name={phoneLineFields.closureId} value={closure.id} />
				<SubmitButton class={dangerButtonClasses} savingLabel="Opening…">Open on those days</SubmitButton>
			</form>
		</li>
	{/each}
</ul>
