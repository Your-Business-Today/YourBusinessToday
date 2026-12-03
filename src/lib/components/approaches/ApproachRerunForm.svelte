<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import { approachLimits } from '$lib/data/approaches/approachRules';
	import { inputClasses } from '$lib/components/site/formStyles';

	let { approachId, onclose }: { approachId: string; onclose: () => void } = $props();
</script>

<form method="POST" action="?/rerun" class="flex flex-wrap items-center gap-2">
	<input type="hidden" name="approachId" value={approachId} />
	<input
		name="note"
		maxlength={approachLimits.longestRedraftNote}
		placeholder="What should change? (optional)"
		aria-label="What should change"
		class={`min-w-0 flex-1 ${inputClasses}`}
	/>
	<Button type="submit" look="primary">Queue the redraft</Button>
	<Button look="ghost" onclick={onclose}>Cancel</Button>
</form>
