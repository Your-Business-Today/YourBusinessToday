<script lang="ts">
	import LineIcon from './LineIcon.svelte';
	import { discoveryCallLabel, discoveryCallPath } from '$lib/data/discoveryCall';

	let {
		label = discoveryCallLabel,
		isSolid = false,
		isCompact = false,
		hasCalendarIcon = false,
		class: extraClasses = ''
	}: {
		label?: string;
		isSolid?: boolean;
		isCompact?: boolean;
		hasCalendarIcon?: boolean;
		class?: string;
	} = $props();

	const outlineClasses = 'border border-action bg-surface text-action hover:bg-information-ground';
	const solidClasses = 'border border-action bg-action text-action-ink hover:brightness-110';
	const regularSizeClasses = 'gap-3 rounded-md px-6 py-3';
	const compactSizeClasses = 'gap-1.5 rounded-md px-3 py-1 text-sm';
	const regularArrowClasses = 'h-5 w-5 shrink-0';
	const compactArrowClasses = 'h-4 w-4 shrink-0';
</script>

<a
	href={discoveryCallPath}
	class={[
		'inline-flex items-center font-display font-medium transition',
		isCompact ? compactSizeClasses : regularSizeClasses,
		isSolid ? solidClasses : outlineClasses,
		extraClasses
	]}
>
	{#if hasCalendarIcon}
		<LineIcon kind="calendar" class="h-6 w-6 shrink-0" />
	{/if}
	{label}
	<LineIcon kind="arrow" class={isCompact ? compactArrowClasses : regularArrowClasses} />
</a>
