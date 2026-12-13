<script lang="ts">
	import { monthFrom, monthHeadingOf } from '$lib/legacyArchives/jbb/labour/labourMonths';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { month }: { month: string } = $props();

	const monthHref = (shown: string) => `?month=${shown}`;
</script>

<nav aria-label="Month" class="flex items-center gap-3 text-sm">
	<a href={monthHref(monthFrom(month, -1))} class={quietButtonClasses}>‹ Prev</a>
	<span class="font-medium">{monthHeadingOf(month)}</span>
	<a href={monthHref(monthFrom(month, 1))} class={quietButtonClasses}>Next ›</a>
</nav>
