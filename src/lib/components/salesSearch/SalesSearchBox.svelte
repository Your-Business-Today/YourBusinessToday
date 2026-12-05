<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { inputClasses } from '$lib/components/site/formStyles';
	import { searchWordLimits } from '$lib/data/salesSearch/salesSearch';

	let { words = '' }: { words?: string } = $props();
</script>

<form method="GET" action="/clients/search" role="search" class="flex w-full max-w-xl items-center gap-2">
	<input
		type="search"
		name="q"
		value={words}
		required
		minlength={searchWordLimits.fewest}
		maxlength={searchWordLimits.most}
		placeholder="Find a company by name or number, or a person by name"
		aria-label="Search companies and people"
		class={inputClasses}
	/>
	<SubmitButton>Search</SubmitButton>
</form>
