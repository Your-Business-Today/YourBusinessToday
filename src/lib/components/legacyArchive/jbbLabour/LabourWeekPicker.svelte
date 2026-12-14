<script lang="ts">
	import { weekFrom, weekHeadingOf } from '$lib/legacyArchives/jbb/labour/labourWeeks';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { week }: { week: string } = $props();

	const weekHref = (monday: string) => `?week=${monday}`;
</script>

<nav aria-label="Week" class="flex items-center gap-3 text-sm">
	<a href={weekHref(weekFrom(week, -1))} class={quietButtonClasses}>‹ Prev</a>
	<span class="font-medium">{weekHeadingOf(week)}</span>
	<a href={weekHref(weekFrom(week, 1))} class={quietButtonClasses}>Next ›</a>
</nav>
