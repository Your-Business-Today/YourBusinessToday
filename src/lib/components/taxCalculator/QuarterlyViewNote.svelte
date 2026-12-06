<script lang="ts">
	import { formatLongDate } from '$lib/data/taxCalculator/taxDates';

	let { dueOn }: { dueOn: string } = $props();
</script>

<p class="rounded-md border border-caution bg-caution-ground p-4 text-sm text-ink-muted">
	<strong class="text-ink">About the quarterly view:</strong> a rough picture of each Making Tax Digital update,
	assuming the year is spread evenly. You don’t pay tax quarterly — the bill is still due in one go by
	{formatLongDate(dueOn)}.
</p>
